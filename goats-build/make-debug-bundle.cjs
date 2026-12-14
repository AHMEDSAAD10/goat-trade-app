// Make a debug copy of the pinned Goats ESM bundle that, instead of running
// the closed-world verifier, hands the generated JS to globalThis.__GOATS_DUMP__.
// Read-only over the installed package: writes to the repo's goats-build/debug/.
const fs = require('fs');
const path = require('path');

const PIN = 'C:/Users/Trading/Documents/Default Project/_captures/goat-app-mirror-dataonly/goats-build/node_modules/goats/dist';
const OUT = 'C:/Users/Trading/Documents/Default Project/_captures/goat-app-mirror-dataonly/goats-build/debug';
fs.mkdirSync(OUT, { recursive: true });

const GATE = 'if(e.verify!==!1&&n!==null){const g=ps(p,{ecmaVersion:"latest"});rT(g)}';
const REPL = 'if(globalThis.__GOATS_DUMP__)globalThis.__GOATS_DUMP__(p);';

for (const f of ['goats.min.es.js']) {
  const src = fs.readFileSync(path.join(PIN, f), 'utf8');
  const n = src.split(GATE).length - 1;
  if (n !== 1) { console.log('GATE occurrences', n, 'in', f, '- abort'); process.exit(1); }
  fs.writeFileSync(path.join(OUT, f), src.replace(GATE, REPL));
  console.log('wrote', f, 'replaced gate');
}