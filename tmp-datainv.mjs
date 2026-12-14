// tmp-datainv.mjs — read-only inventory of the mirror's persisted user data.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'data');
const db = new DatabaseSync(join(dir, 'cloud.db'), { readOnly: true });

const tables = ['users', 'sessions', 'resources', 'scripts', 'script_versions', 'drawings', 'blobs', 'schema_meta'];
console.log('=== table row counts ===');
for (const t of tables) {
  try {
    const n = db.prepare('SELECT COUNT(*) AS n FROM ' + t).get();
    console.log(t.padEnd(16), n.n);
  } catch (e) { console.log(t.padEnd(16), 'ERR ' + e.message); }
}

const dump = (label, sql) => {
  console.log('\n=== ' + label + ' ===');
  try {
    const rows = db.prepare(sql).all();
    for (const r of rows) console.log(JSON.stringify(r));
    if (!rows.length) console.log('(empty)');
  } catch (e) { console.log('ERR ' + e.message); }
};

dump('resources grouped by owner+type', 'SELECT owner_id, type, COUNT(*) AS n FROM resources GROUP BY owner_id, type ORDER BY type');
dump('drawings grouped by symbol', 'SELECT owner_id, symbol, interval, COUNT(*) AS n FROM drawings GROUP BY owner_id, symbol, interval ORDER BY n DESC');
dump('scripts', 'SELECT id, owner_id, name, updated_at FROM scripts ORDER BY updated_at DESC LIMIT 40');
dump('blobs', 'SELECT id, owner_id, mime, length(data) AS bytes, created_at FROM blobs ORDER BY created_at DESC LIMIT 40');
dump('users', 'SELECT id, name, created_at FROM users');

console.log('\n=== blobs total bytes by mime ===');
try {
  for (const r of db.prepare('SELECT mime, COUNT(*) AS n, SUM(length(data)) AS bytes FROM blobs GROUP BY mime').all()) console.log(JSON.stringify(r));
} catch (e) { console.log('ERR ' + e.message); }

console.log('\n=== extrema ===');
for (const [label, sql] of [
  ['drawings/data points', 'SELECT COUNT(*) AS n FROM drawings'],
  ['resources createdAt range', 'SELECT MIN(created_at) AS min, MAX(created_at) AS max FROM resources'],
]) {
  try { console.log(label, JSON.stringify(db.prepare(sql).get())); } catch (e) { console.log(label, 'ERR ' + e.message); }
}

// resource payload shapes for one row of each type
console.log('\n=== sample resource payloads (keys + size) ===');
try {
  for (const t of db.prepare('SELECT DISTINCT type FROM resources').all()) {
    const r = db.prepare('SELECT id, owner_id, type, key, length(data) AS bytes FROM resources WHERE type = ? LIMIT 1').get(t.type);
    console.log(JSON.stringify(r));
  }
} catch (e) { console.log('ERR ' + e.message); }

db.close();

console.log('\n=== data/ json stores ===');
for (const f of readdirSync(dir)) {
  const p = join(dir, f);
  let st; try { st = statSync(p); } catch { continue; }
  console.log((st.isDirectory() ? 'DIR ' : 'FILE').padEnd(5), String(st.size).padStart(9), f);
}
console.log('snapshots dir entries:', existsSync(join(dir, 'snapshots')) ? readdirSync(join(dir, 'snapshots')).length : 'none');

for (const name of ['layouts.json', 'drawingTemplates.json', 'chartThemes.json', 'chartStorage.json']) {
  const p = join(dir, name);
  if (!existsSync(p)) { console.log('\n' + name + ': missing'); continue; }
  const raw = readFileSync(p, 'utf8');
  let j; try { j = JSON.parse(raw); } catch { console.log('\n' + name + ': not JSON (' + raw.length + ' chars)'); continue; }
  const keys = Array.isArray(j) ? 'array[' + j.length + ']' : Object.keys(j);
  console.log('\n' + name + ' bytes=' + raw.length + ' keys=' + JSON.stringify(keys).slice(0, 300));
  if (name === 'layouts.json' && !Array.isArray(j)) {
    for (const k of Object.keys(j).slice(0, 10)) {
      const v = j[k];
      console.log('  layout ' + k + ' -> ' + (v && v.name ? 'name=' + v.name : typeof v) + ' keys=' + JSON.stringify(Object.keys(v || {})).slice(0, 140));
    }
  }
}
