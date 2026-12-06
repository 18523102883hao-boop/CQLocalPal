const pairedRoutes = new Set(['/', '/services/', '/tours/', '/booking/', '/partners/', '/contact/']);

export function languageLinks(pathname: string) {
  const zh = pathname.startsWith('/zh/');
  const relative = pathname.replace(/^\/(en|zh)(?=\/)/, '').replace(/\/?$/, '/');
  const paired = pairedRoutes.has(relative) || /^\/services\/[^/]+\/$/.test(relative);
  return {
    zh,
    paired,
    english: paired ? `/en${relative}` : '/en/',
    chinese: paired ? `/zh${relative}` : '/zh/',
  };
}
