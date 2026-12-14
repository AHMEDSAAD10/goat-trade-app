// tmp-last.mjs — close the gold/OANDA question.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'data');
const db = new DatabaseSync(join(dir, 'cloud.db'), { readOnly: true });

console.log('=== drawings rows mentioning OANDA / XAUUSD ===');
for (const r of db.prepare("SELECT storage_key, length(data) AS bytes FROM drawings WHERE data LIKE '%OANDA%' OR data LIKE '%XAUUSD%'").all()) console.log(JSON.stringify(r));
console.log('drawings total rows:', db.prepare('SELECT COUNT(*) AS n FROM drawings').get().n);

console.log('\n=== alert symbols (distinct) ===');
const syms = db.prepare("SELECT name, COUNT(*) AS n FROM resources WHERE type='alert' GROUP BY name ORDER BY name").all();
console.log(syms.map(s => s.name + ' x' + s.n).join(', '));

console.log('\n=== resources containing XAUUSD ===');
for (const r of db.prepare("SELECT type, name, external_id, length(data) AS bytes FROM resources WHERE data LIKE '%XAUUSD%'").all()) console.log(JSON.stringify(r));

console.log('\n=== where XAUUSD appears in data/layouts.json ===');
const L = JSON.parse(readFileSync(join(dir, 'layouts.json'), 'utf8'));
for (const [id, lay] of Object.entries(L)) {
  const c = typeof lay.content === 'string' ? lay.content : JSON.stringify(lay.content);
  const n = (c.match(/XAUUSD/g) || []).length;
  if (n) {
    const idx = c.indexOf('XAUUSD');
    console.log(id + ': ' + n + ' hits, context=' + JSON.stringify(c.slice(Math.max(0, idx - 160), idx + 120)));
  }
}

console.log('\n=== drawing symbols across layouts in data/layouts.json ===');
for (const [id, lay] of Object.entries(L)) {
  const c = typeof lay.content === 'string' ? lay.content : JSON.stringify(lay.content);
  const dimg = (c.match(/LineToolImage/g) || []).length;
  const tools = (c.match(/LineTool\w+/g) || []);
  const uniq = [...new Set(tools)];
  console.log(id + ' name=' + lay.name + ' content_len=' + c.length + ' LineToolImage=' + dimg + ' toolTypes=' + JSON.stringify(uniq));
}
db.close();
