// tmp-drawinv.mjs — what drawing/object types and symbols are stored.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'data');
const db = new DatabaseSync(join(dir, 'cloud.db'), { readOnly: true });

const rows = db.prepare("SELECT storage_key, data FROM drawings WHERE deleted_at IS NULL").all();
for (const r of rows) {
  let j; try { j = JSON.parse(r.data); } catch { console.log(r.storage_key + ': not JSON'); continue; }
  const sources = j.sources || j;
  const byType = {}, bySymbol = {};
  let total = 0, nonNull = 0;
  const walk = (obj) => {
    for (const v of Object.values(obj || {})) {
      if (!v || typeof v !== 'object') continue;
      total++;
      if (v.state) {
        nonNull++;
        const t = (v.state && v.state.type) || v.type || '(no type)';
        byType[t] = (byType[t] || 0) + 1;
        const s = v.symbol || (v.state && v.state.symbol) || '(none)';
        bySymbol[s] = (bySymbol[s] || 0) + 1;
      }
    }
  };
  walk(sources);
  console.log('\n### ' + r.storage_key + '  bytes=' + r.data.length + '  topKeys=' + JSON.stringify(Object.keys(j)));
  console.log('  entries=' + total + ' withState=' + nonNull);
  console.log('  byType=' + JSON.stringify(byType));
  console.log('  bySymbol=' + JSON.stringify(bySymbol));
  const json = r.data;
  for (const probe of ['Image', 'image', 'data:image', '.png', 'http']) {
    const n = (json.match(new RegExp(probe.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    console.log('  probe "' + probe + '": ' + n);
  }
  const m = json.match(/"http[^"]{0,120}"/g);
  if (m) console.log('  urls: ' + JSON.stringify([...new Set(m)].slice(0, 8)));
}
db.close();

const dp = JSON.parse(readFileSync(join(dir, '_drawing-payload.json'), 'utf8'));
console.log('\n### _drawing-payload.json (legacy file store)');
console.log('  clientId=' + dp.clientId);
console.log('  drawing_groups=' + JSON.stringify(dp.drawing_groups));
const s = dp.sources || {};
const types = {}, syms = {}, live = {};
for (const [k, v] of Object.entries(s)) {
  if (!v) { live['null'] = (live['null'] || 0) + 1; continue; }
  const t = (v.state && v.state.type) || v.type || '?';
  types[t] = (types[t] || 0) + 1;
  syms[v.symbol || '?'] = (syms[v.symbol || '?'] || 0) + 1;
}
console.log('  byType=' + JSON.stringify(types));
console.log('  bySymbol=' + JSON.stringify(syms));
console.log('  nullEntries=' + (live['null'] || 0));
