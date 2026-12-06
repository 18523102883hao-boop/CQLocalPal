#!/usr/bin/env bash
# Run on Lighthouse after uploads have finished.
set -euo pipefail

base=/var/www/cqbuddy
host=www.cqbuddy.com
release_id=${1:?release id is required}
commit=${2:?commit sha is required}

[[ $release_id =~ ^run[0-9]+-[0-9]+$ && $commit =~ ^[a-f0-9]{40}$ ]]
release="$base/releases/$release_id"
expected="$commit $release_id"
marker=/deployment-id.txt
current="$base/current"
previous="$base/previous"
web_paths=(
    /en/ /en/services/ /en/booking/ /en/travel-kit/ /en/sw.js /manifest.webmanifest /offline-pack/en/latest.json
    /zh/ /zh/services/ /zh/booking/
    /zh/services/chongqing-city-one-day/ /zh/services/chongqing-wulong-two-days/
)

exec 9>"$base/.deploy.lock"
flock -w 45 9

old=$(readlink -f "$current")
old_previous=$(readlink "$previous" || true)
[[ -L $current && $old == "$base/releases/"* && -d $old ]]
[[ -d $release && ! -L $release && $old != "$release" ]]
[[ $(cat "$release$marker") == "$expected" ]]
for path in "${web_paths[@]}"; do
    file=$release$path
    if [[ $path == */ ]]; then file+=index.html; fi
    [[ -f $file && -s $file ]]
done

replace_link() {
    local target=$1 link=$2 temp_dir
    temp_dir=$(mktemp -d "$base/.link.XXXXXXXX")
    if ! ln -s -- "$target" "$temp_dir/link" || ! mv -Tf -- "$temp_dir/link" "$link"; then
        rm -f -- "$temp_dir/link"
        rmdir -- "$temp_dir"
        return 1
    fi
    rmdir -- "$temp_dir"
}

rollback_if_needed() {
    local status=$?
    trap - EXIT HUP INT TERM
    if (( status != 0 )) && [[ $(readlink -f "$current") == "$release" ]]; then
        if replace_link "$old" "$current"; then
            echo "Health checks failed. Restored $old" >&2
        else
            echo "Automatic rollback failed. Restore $old immediately." >&2
        fi
    fi
    if (( status != 0 )) && [[ $(readlink "$previous" || true) == "$old" ]]; then
        if [[ -n $old_previous ]]; then
            replace_link "$old_previous" "$previous" || echo "Could not restore the previous release link." >&2
        else
            rm -- "$previous"
        fi
    fi
    exit "$status"
}

trap rollback_if_needed EXIT
trap 'exit 1' HUP INT TERM

replace_link "$old" "$previous"
replace_link "$release" "$current"

check_site() {
    local -a curl_args=(--fail --silent --show-error --max-time 8 --retry 1 --retry-delay 1)
    local path code
    [[ $(curl "${curl_args[@]}" "$@" "https://$host$marker") == "$expected" ]]
    for path in "${web_paths[@]}"; do
        code=$(curl "${curl_args[@]}" "$@" -o /dev/null -w '%{http_code}' "https://$host$path")
        if [[ $code != 200 ]]; then
            echo "Unexpected HTTP $code on $path" >&2
            return 1
        fi
    done
}

check_site --resolve "$host:443:127.0.0.1"
check_site
trap - EXIT HUP INT TERM
printf 'Published %s\nPrevious %s\n' "$release_id" "$old"

# Preserve the active release, its immediate predecessor, and the five newest attempts.
find "$base/releases" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %p\n' |
    sort -nr |
    tail -n +6 |
    while IFS=' ' read -r _ candidate; do
        [[ ${candidate##*/} =~ ^run[0-9]+(-[0-9]+)?$ ]] || continue
        [[ $candidate != "$release" && $candidate != "$old" ]] || continue
        rm -rf -- "$candidate" || echo "Could not remove retired release $candidate" >&2
    done || echo "Could not complete release retention" >&2
