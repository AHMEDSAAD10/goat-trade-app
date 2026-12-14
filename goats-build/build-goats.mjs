// Build Goats from the vendored TypeScript sources in ./goats-src/src.
//
// The npm package ships only minified bundles. The sources below were extracted
// from `goats.min.es.js.map` (sourcesContent) so the four transpiler gaps we
// need to fix can be edited as TypeScript and rebuilt, instead of patched into
// minified output.
//
//   node build-goats.mjs            # both bundles
//   node build-goats.mjs esm        # only the ESM bundle (node + tests)
//   node build-goats.mjs browser    # only the browser IIFE bundle
//
// Output: ./goats-local/goats.min.es.js and ./goats-local/goats.min.browser.js
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';
import * as path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.join(here, 'goats-src', 'src');
const outDir = path.join(here, 'goats-local');

// `@goats/...` is the package's own path alias for `src/...`. A plugin path is
// used verbatim, so the extension / directory index is resolved here.
const fsMod = await import('node:fs');
function resolveFile(base) {
  for (const candidate of [base, base + '.ts', path.join(base, 'index.ts')]) {
    if (fsMod.existsSync(candidate) && fsMod.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

const aliasPlugin = {
  name: 'goats-alias',
  setup(build) {
    build.onResolve({ filter: /^@goats\// }, (args) => {
      const base = path.join(srcRoot, args.path.slice('@goats/'.length));
      const hit = resolveFile(base);
      return hit ? { path: hit } : { errors: [{ text: 'unresolved alias ' + args.path }] };
    });
  },
};

// The FileImportResolver imports node built-ins. The browser build never
// instantiates it (it is gated on `process.versions.node`), so the imports are
// replaced with empty modules there — same shape as the published bundle.
const nodeStubPlugin = {
  name: 'goats-node-stub',
  setup(build) {
    build.onResolve({ filter: /^(fs|path|url)$/ }, (args) => ({
      path: args.path,
      namespace: 'node-stub',
    }));
    build.onLoad({ filter: /.*/, namespace: 'node-stub' }, () => ({
      contents: [
        'export const fileURLToPath = () => "";',
        'export const dirname = () => "";',
        'export const join = (...parts) => parts.join("/");',
        'export const resolve = (...parts) => parts.join("/");',
        'export const existsSync = () => false;',
        'export const readFileSync = () => "";',
        'export default {};',
      ].join('\n'),
      loader: 'js',
    }));
  },
};

const shared = {
  bundle: true,
  minify: true,
  target: ['es2020'],
  logLevel: 'info',
  legalComments: 'none',
  // The sources use legacy TypeScript method decorators (`@silentInSecondary`
  // reads `descriptor.value`). esbuild defaults to the TC39 decorators, which
  // pass `(value, context)` and crash at class-definition time.
  tsconfigRaw: {
    compilerOptions: {
      experimentalDecorators: true,
      useDefineForClassFields: false,
    },
  },
  // Shipped bundles carry no debug hooks (see `transpiler/index.ts`).
  define: { __GOATS_DEBUG_HOOKS__: 'false' },
};

const targets = {
  esm: {
    entryPoints: [path.join(srcRoot, 'index.ts')],
    outfile: path.join(outDir, 'goats.min.es.js'),
    format: 'esm',
    platform: 'node',
    plugins: [aliasPlugin],
  },
  browser: {
    entryPoints: [path.join(srcRoot, 'index.ts')],
    outfile: path.join(outDir, 'goats.min.browser.js'),
    format: 'iife',
    globalName: 'GoatsLib',
    platform: 'browser',
    plugins: [aliasPlugin, nodeStubPlugin],
    // A worker has no `process`. Injecting a local shim keeps the bundle from
    // throwing on any `process` probe, without leaking a global onto `self`.
    inject: [path.join(here, 'shims', 'process-shim.js')],
  },
};

const which = process.argv[2];
for (const [name, config] of Object.entries(targets)) {
  if (which && which !== name) continue;
  console.log('building', name);
  await esbuild.build({ ...shared, ...config });
}

// The ESM bundle lives under a CommonJS package (goats-build/package.json), so
// mark the output directory as ESM for Node to load it.
fsMod.writeFileSync(path.join(outDir, 'package.json'), '{ "type": "module" }\n');