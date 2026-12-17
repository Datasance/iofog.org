// Redoc's sidebar credit loads its logo from cdn.redoc.ly, and Redoc has no option to turn
// it off. This plugin rewrites that one URL in the Redoc bundle to an empty data: URL at
// build time, so the browser makes no request; Redoc's onError handler then drops the
// image and the text credit stays. If a Redoc update changes the string, the build fails,
// so the request cannot come back unnoticed.
const path = require('path');

module.exports = function noRedocLogo() {
  return {
    name: 'no-redoc-logo',
    configureWebpack() {
      return {
        module: {
          rules: [
            {
              test: /[\\/]node_modules[\\/]redoc[\\/]bundles[\\/]redoc\.(browser\.)?lib\.js$/,
              use: [{ loader: path.join(__dirname, 'loader.js') }],
            },
          ],
        },
      };
    },
  };
};
