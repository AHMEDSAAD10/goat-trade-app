// Scan the app bundles for study ids of the form Name@goat-<pack>-<N>
const fs = require('fs');
const path = require('path');

const roots = [
  'static.goat.com/static/bundles',
  'www.goat.com',
];

const re = /[A-Za-z0-9_][A-Za-z0-9_\/ %$().,'+-]{0,60}@goat-[a-z]+studies-[0-9]+!?/g;
// also allow @goat-volumebyprice-N, @goat-patterndetection etc
const re2 = /[A-Za-z0-9_][A-Za-z0-9_\/ %$().,'+-]{0,60}@goat-[a-z]+-[0-9]+!?/g;

const found = new Map(); // id -> count
const packs = new Map();

function scanText(t) {
  let m;
  re.lastIndex = 0;
  while ((m = re.exec(t))) {
    const id = m[0];
    found.set(id, (found.get(id) || 0) + 1);
    const pack = id.replace(/^.*@/, '@');
    packs.set(pack, (packs.get(pack) || 0) + 1);
  }
  re2.lastIndex = 0;
  while ((m = re2.exec(t))) {
    const id = m[0];
    if (/@goat-[a-z]+-[0-9]+!?$/.test(id)) {
      found.set(id, (found.get(id) || 0) + 1);
      const pack = id.replace(/^.*@/, '@');
      packs.set(pack, (packs.get(pack) || 0) + 1);
    }
  }
}

function walk(dir, depth) {
  if (depth > 4) return;
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, depth + 1);
    else if (/\.(js|json|html)$/i.test(e.name)) {
      let t = '';
      try { t = fs.readFileSync(p, 'utf8'); } catch (err) { continue; }
      scanText(t);
    }
  }
}

roots.forEach(r => walk(r, 0));

const ids = [...found.keys()].sort();
const builtins = ids.filter(id => /@goat-basicstudies-/.test(id));
const others = ids.filter(id => !/@goat-basicstudies-/.test(id));

console.log('TOTAL distinct ids:', ids.length);
console.log('goat-basicstudies ids:', builtins.length);
console.log('other pack ids:', others.length);
console.log('');
console.log('--- packs ---');
[...packs.entries()].sort((a, b) => b[1] - a[1]).forEach(([p, c]) => console.log(c, p));
console.log('');
console.log('--- other-pack ids ---');
others.sort().forEach(x => console.log(x));

fs.writeFileSync('tmp-appscan-ids.json', JSON.stringify(ids, null, 2));
console.log('\nwrote tmp-appscan-ids.json');
