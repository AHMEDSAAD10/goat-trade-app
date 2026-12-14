// tmp-datainv2.mjs — corrected inventory pass.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'data');
const db = new DatabaseSync(join(dir, 'cloud.db'), { readOnly: true });
const dump = (label, sql, limit = 60) => {
  console.log('\n=== ' + label + ' ===');
  try {
    const rows = db.prepare(sql).all();
    rows.slice(0, limit).forEach(r => console.log(JSON.stringify(r)));
    if (!rows.length) console.log('(empty)');
    if (rows.length > limit) console.log('... +' + (rows.length - limit) + ' more');
  } catch (e) { console.log('ERR ' + e.message); }
};

dump('users', 'SELECT id, username, email, created_at, (password_hash IS NOT NULL) AS has_pw FROM users');
dump('drawings', 'SELECT owner_id, layout_id, storage_key, symbol, length(data) AS bytes, updated_at FROM drawings');
dump('blobs', 'SELECT id, owner_id, mime, length(bytes) AS bytes, storage_key, created_at FROM blobs');
dump('resources: name + size per type', 'SELECT type, external_id, name, length(data) AS bytes FROM resources ORDER BY type, name');
db.close();

const rd = (f) => { const p = join(dir, f); return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null; };

console.log('\n=== layouts.json: per-layout summary ===');
const layouts = rd('layouts.json') || {};
for (const [id, L] of Object.entries(layouts)) {
  const content = typeof L.content === 'string' ? L.content.length : JSON.stringify(L.content || '').length;
  console.log(JSON.stringify({ id, name: L.name, symbol: L.symbol, short_name: L.short_name, resolution: L.resolution, content_len: content, studies: Array.isArray(L.study_meta_info_map) ? L.study_meta_info_map.length : Object.keys(L.study_meta_info_map || {}).length, modified: L.modified_iso }));
}

console.log('\n=== _drawing-payload.json ===');
const dp = rd('_drawing-payload.json');
if (dp) {
  const keys = Object.keys(dp);
  console.log('top keys (' + keys.length + '):', JSON.stringify(keys).slice(0, 600));
  for (const k of keys.slice(0, 5)) {
    const v = dp[k];
    console.log('  ' + k + ' -> ' + (v === null ? 'null' : typeof v) + ' len=' + JSON.stringify(v).length + ' head=' + JSON.stringify(v).slice(0, 220));
  }
}

console.log('\n=== chartStorage.json ===');
const cs = rd('chartStorage.json');
if (cs) for (const [k, v] of Object.entries(cs)) console.log('  ' + k + ' len=' + JSON.stringify(v).length + ' head=' + JSON.stringify(v).slice(0, 200));

console.log('\n=== settings.json top keys ===');
const st = rd('settings.json');
if (st) console.log(Object.keys(st).slice(0, 60).join(', '));

console.log('\n=== watchlist resource payload keys ===');
const db2 = new DatabaseSync(join(dir, 'cloud.db'), { readOnly: true });
try {
  const r = db2.prepare("SELECT name, length(data) AS bytes, substr(data,1,400) AS head FROM resources WHERE type='watchlist'").all();
  r.forEach(x => console.log(JSON.stringify(x)));
} catch (e) { console.log('ERR ' + e.message); }
try {
  const r = db2.prepare("SELECT name, substr(data,1,300) AS head FROM resources WHERE type='layout'").all();
  r.forEach(x => console.log('layout: ' + JSON.stringify(x)));
} catch (e) { console.log('ERR ' + e.message); }
try {
  const r = db2.prepare("SELECT name, substr(data,1,200) AS head FROM resources WHERE type='study_template' LIMIT 8").all();
  r.forEach(x => console.log('study_template: ' + JSON.stringify(x)));
} catch (e) { console.log('ERR ' + e.message); }
try {
  const r = db2.prepare("SELECT name, substr(data,1,200) AS head FROM resources WHERE type='screener'").all();
  r.forEach(x => console.log('screener: ' + JSON.stringify(x)));
} catch (e) { console.log('ERR ' + e.message); }
db2.close();
