// Dump the generated JS for one Goat script using the debug bundle.
// Run: node --enable-source-maps dump-code.mjs <slug> [outfile]
const ENTRY = process.env.GOATS_ENTRY || './goats-local/debug/goats.es.js';
const { Goats } = await import(ENTRY);
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = String.raw`C:\Users\Trading\Documents\Default Project\_captures\goat-app-mirror-dataonly`;
const SRC = process.env.GOATS_SRC_DIR || join(ROOT, 'goat-build', 'scripts');
const BASE = 'http://127.0.0.1:8288/goat-facade.goat.com/goat-facade';

const candles = [];
let px = 100;
for (let i = 0; i < 60; i++) {
  const o = px;
  const c = px + Math.sin(i / 11) * 2;
  candles.push({ open: o, high: Math.max(o, c) + 0.8, low: Math.min(o, c) - 0.8, close: c, volume: 1000, openTime: 1704067200000 + i * 3600000 });
  px = c;
}

const enc = (s) => encodeURIComponent(s);
const libCache = new Map();
async function resolveLib(pathOrUser, infoOrName, versionArg) {
  // The installed resolver signature is (path, {path, user, name, version}).
  let user, name, version;
  if (infoOrName && typeof infoOrName === 'object') {
    ({ user, name, version } = infoOrName);
  } else {
    user = pathOrUser; name = infoOrName; version = versionArg;
  }
  const ck = `${user}/${name}/${version}`;
  if (libCache.has(ck)) return libCache.get(ck);
  const p = (async () => {
    const r1 = await fetch(`${BASE}/get_lib_export_data/${enc(user)}/${enc(name)}/${enc(version || 'last')}`);
    if (!r1.ok) throw new Error('lib export ' + r1.status);
    const info = await r1.json();
    const r2 = await fetch(`${BASE}/get/${enc(info.libInfo.scriptIdPart)}/${enc(info.libInfo.version)}`);
    return (await r2.json()).source;
  })();
  libCache.set(ck, p);
  return p;
}

let captured = null;
globalThis.__GOATS_DUMP__ = (code) => { if (captured === null) captured = code; };

const slug = process.argv[2];
const out = process.argv[3] || join(ROOT, 'goats-build', 'debug', slug + '.generated.js');
const src = readFileSync(join(SRC, slug + '.goat'), 'utf8');
const ind = new Goats(candles, 'LOCAL', '60', candles.length);
if (typeof ind.setImportResolver === 'function') ind.setImportResolver(resolveLib);
try { await ind.run(src); } catch (e) { console.log('run error (expected if verification was the only blocker):', String(e.message).slice(0, 160)); }
if (captured === null) { console.log('NO CODE CAPTURED'); process.exit(1); }
writeFileSync(out, captured);
console.log('wrote', out, captured.length, 'chars');
