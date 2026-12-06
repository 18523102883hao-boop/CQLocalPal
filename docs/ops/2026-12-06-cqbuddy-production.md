# CQ Buddy 生产发布与服务器运维

生产域名为 `www.cqbuddy.com`。腾讯云 Lighthouse 香港实例以 Nginx 提供 Astro 静态产物。域名根站和 HTTP 入口跳到 HTTPS，`/assessment/` 代理到本机独立服务。

## 发布

- 合并到 `main` 后，`Deploy to HK Server` 工作流运行 Node.js 22、`npm ci`、`npm run check` 和 `npm run build`。也可以在 Actions 页从最新的 `main` 手动启动发布。
- Workflow 使用仓库秘密 `DEPLOY_SSH_KEY` 登录专用服务器和现有 root 部署账户。主机公钥从腾讯云可信控制台核对，并存放于 Actions 变量 `DEPLOY_KNOWN_HOSTS`。重装实例时通过控制台核对新主机公钥并更新变量。
- 每次上传进入独立的 `/var/www/cqbuddy/releases/run<运行编号>-<尝试编号>`。切换后服务器核对提交标识和首页、服务、询单及 PWA 路径。源站或服务器侧公网请求失败，自动恢复原版本。GitHub runner 的最后一次外部检查独立报告网络或发布问题。通过检查后保留最近五次尝试以及正在使用的两个版本。
- `/deployment-id.txt` 输出 Git 提交 SHA 和发布编号，可与 Actions 核对。GitHub Pages 工作流用于单独的备用构建，生产 DNS 指向 Lighthouse。

## 配置与应急

- `ops/nginx/cqbuddy.conf` 对应服务器的 `/etc/nginx/conf.d/cqbuddy.conf`。在已有服务器上更新时先备份配置，运行 `nginx -t`，通过后运行 `systemctl reload nginx`。
- Let's Encrypt 续期使用固定的 HTTP-01 目录 `/var/www/cqbuddy/acme`。站点版本切换只更新 `current` 和 `previous` 软链接。可临时写入 `acme/.well-known/acme-challenge/` 的随机文件，确认 apex 和 www 均可从 HTTP 读取后移除。
- 手工回到上一版时，先停下并发的 Actions 发布。在腾讯云命令面板用以下命令确认两个路径，复核目标后原子切换。

```bash
cd /var/www/cqbuddy
readlink -f current
readlink -f previous
test -s previous/en/index.html
temp_dir=$(mktemp -d .rollback.XXXXXXXX)
ln -s "$(readlink -f previous)" "$temp_dir/current"
mv -Tf "$temp_dir/current" current
rmdir "$temp_dir"
curl -fsS https://www.cqbuddy.com/en/ -o /dev/null
```

- 复核官网和 `/assessment/` 返回 HTTP 200，并打开离线工具包执行一次保存、断网和打开攻略。服务工件只包含公开内容。
