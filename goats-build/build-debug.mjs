// Same graph as build-goats.mjs, but unminified + inline sourcemap, for reading
// a stack trace in the rebuilt sources. Output: ./goats-local/debug/goats.es.js
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';
import * as path from 'node:path';
import * as fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.join(here, 'goats-src', 'src');
const outDir = path.join(here, 'goats-local', 'debug');

function resolveFile(base) {
  for (const candidate of [base, base + '.ts', path.join(base, 'index.ts')]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

const aliasPlugin = {
  name: 'goats-alias',
  setup(build) {
    build.onResolve({ filter: /^@goats\// }, (args) => {
      const hit = resolveFile(path.join(srcRoot, args.path.slice('@goats/'.length)));
      return hit ? { path: hit } : { errors: [{ text: 'unresolved alias ' + args.path }] };
    });
  },
};

fs.mkdirSync(outDir, { recursive: true });
await esbuild.build({
  entryPoints: [path.join(srcRoot, 'index.ts')],
  outfile: path.join(outDir, 'goats.es.js'),
  bundle: true,
  minify: false,
  sourcemap: 'inline',
  sourcesContent: true,
  target: ['es2020'],
  format: 'esm',
  platform: 'node',
  plugins: [aliasPlugin],
  logLevel: 'warning',
  tsconfigRaw: {
    compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false },
  },
  // Debug build keeps the dump hooks enabled.
  define: { __GOATS_DEBUG_HOOKS__: 'true' },
});
fs.writeFileSync(path.join(outDir, 'package.json'), '{ "type": "module" }\n');
console.log('wrote', path.join(outDir, 'goats.es.js'));