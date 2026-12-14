const fs = require('fs');
const engineIds = new Set(JSON.parse(fs.readFileSync('tmp-engine-ids.json', 'utf8')));

// --- STD_TO_ENGINE from the engine source ---
const src = fs.readFileSync('app-local/app-local-engine.js', 'utf8');
const start = src.indexOf('var STD_TO_ENGINE = {');
const end = src.indexOf('};', start);
const block = src.slice(start, end);
const pairRe = /'([^']+)'\s*:\s*'([^']+)'/g;
const std = {};
let m;
while ((m = pairRe.exec(block))) std[m[1]] = m[2];

// --- study-map.json ---
const sm = JSON.parse(fs.readFileSync('app-local/study-map.json', 'utf8').replace(/^\uFEFF/, ''));

function check(label, obj) {
  const bad = [];
  for (const k of Object.keys(obj)) {
    if (!engineIds.has(obj[k])) bad.push(k + ' -> ' + obj[k]);
  }
  console.log(label + ': entries=' + Object.keys(obj).length + '  invalid=' + bad.length);
  bad.forEach(b => console.log('  BAD ' + b));
  return bad;
}

const badStd = check('STD_TO_ENGINE', std);
const badSm = check('study-map', sm);

// Reverse coverage: which engine studies are unreachable from either map?
const reachable = new Set([...Object.values(std), ...Object.values(sm)]);
const unreachable = [...engineIds].filter(id => !reachable.has(id));
console.log('\nengine studies not referenced by either map: ' + unreachable.length);
unreachable.forEach(x => console.log('  ' + x));