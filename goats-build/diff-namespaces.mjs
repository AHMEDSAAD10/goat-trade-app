// Diff the runtime namespace surfaces (ta, math, request, ...) of the published
// package against the rebuilt bundle. A missing member here explains an extra
// "<ns>.<fn> is not a function" failure.
import { pathToFileURL } from 'node:url';

const candles = [];
let px = 100;
for (let i = 0; i < 50; i++) {
  const o = px;
  const c = px + Math.sin(i / 11) * 2;
  candles.push({ open: o, high: Math.max(o, c) + 0.8, low: Math.min(o, c) - 0.8, close: c, volume: 1000, openTime: 1704067200000 + i * 86400000 });
  px = c;
}

async function surfaceOf(entry) {
  const m = await import(entry);
  const { Goats } = m;
  const p = new Goats(candles, 'SYNTH', '1D', candles.length);
  // Touch internals defensively: shape differs between builds.
  const ctx = p.context || p._context || p.ctx || null;
  const goat = ctx && (ctx.goat || ctx._goat) ? (ctx.goat || ctx._goat) : null;
  const ns = {};
  if (goat) {
    for (const k of Object.keys(goat)) {
      const v = goat[k];
      if (v && typeof v === 'object') ns[k] = Object.keys(v).sort();
    }
  }
  return { ns, ctxKeys: ctx ? Object.keys(ctx) : [], goatKeys: goat ? Object.keys(goat) : [] };
}

const a = await surfaceOf('goats');
const b = await surfaceOf(pathToFileURL('goats-local/goats.min.es.js').href);

console.log('ctx keys published:', a.ctxKeys.length, 'rebuilt:', b.ctxKeys.length);
console.log('goat namespaces published:', a.goatKeys.length, 'rebuilt:', b.goatKeys.length);
for (const k of new Set([...a.goatKeys, ...b.goatKeys])) {
  const ka = a.ns[k] || [];
  const kb = b.ns[k] || [];
  const missing = ka.filter((x) => !kb.includes(x));
  const extra = kb.filter((x) => !ka.includes(x));
  if (missing.length || extra.length) {
    console.log(`\n${k}: published=${ka.length} rebuilt=${kb.length}`);
    if (missing.length) console.log('  missing:', missing.join(', '));
    if (extra.length) console.log('  extra  :', extra.join(', '));
  }
}
console.log('\ndone');