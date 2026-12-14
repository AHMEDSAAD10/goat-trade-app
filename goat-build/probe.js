// quick probe: what does transpileToGoatJS give us, and is the constructor self-contained?
'use strict';
const fs = require('fs');
const transpiler = require('./node_modules/goat-transpiler/dist/index.cjs');
const src = fs.readFileSync('./scripts/my-buy-signals.goat', 'utf8');

const res = transpiler.transpileToGoatJS(src, 'my-buy-signals', 'My Buy Signals');
console.log('success:', res.success, res.error || '');
if (!res.success) process.exit(1);

const factory = res.indicatorFactory;
console.log('factory type:', typeof factory);
const ci = factory({ Std: {} });
console.log('ci keys:', Object.keys(ci));
const meta = ci.metainfo;
console.log('--- metainfo ---');
console.log(JSON.stringify(meta, null, 1).slice(0, 2200));
console.log('--- constructor source (first 900 chars) ---');
const cs = String(ci.constructor);
console.log(cs.slice(0, 900));
console.log('--- constructor source length:', cs.length);
console.log('__goatJsBody present:', typeof factory.__goatJsBody, factory.__goatJsBody ? factory.__goatJsBody.length : 0);
// free-variable check: identifiers referenced that are not declared in the source (rough scan)
const free = new Set();
const re = /\b(GoatJS|Std|St|window|self)\b/g; let m2;
while ((m2 = re.exec(cs))) free.add(m2[1]);
console.log('external identifiers seen:', [...free].join(', '));
