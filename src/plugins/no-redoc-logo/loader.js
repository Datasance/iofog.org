const LOGO = 'src:"https://cdn.redoc.ly/redoc/logo-mini.svg"';

module.exports = function noRedocLogoLoader(source) {
  if (!source.includes(LOGO)) {
    throw new Error('no-redoc-logo: the Redoc logo URL was not found; check src/plugins/no-redoc-logo after the Redoc update');
  }
  return source.split(LOGO).join('src:"data:,"');
};
