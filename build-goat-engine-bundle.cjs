// build-goat-engine-bundle.cjs — rebuild the browser IIFE bundle of goat-engine.
// Mirrors the original build: format iife, global GoatEngineLib, browser target.
const path = require('path');
const esbuild = require(path.join(__dirname, 'goats-build', 'node_modules', 'esbuild', 'lib', 'main.js'));

const outfile = path.join(__dirname, 'app-local', 'goats', 'goat-engine.browser.js');
const result = esbuild.buildSync({
  entryPoints: [path.join(__dirname, 'goat-engine', 'index.js')],
  bundle: true,
  format: 'iife',
  globalName: 'GoatEngineLib',
  platform: 'browser',
  target: ['es2020'],
  legalComments: 'none',
  outfile,
});
if (result.errors && result.errors.length) {
  console.error(result.errors);
  process.exit(1);
}
console.log('built', outfile);