const fs = require('fs');
const f = 'static.goat.com/static/bundles/en.12559.e61dfd582c7e6e874d53.js';
const s = fs.readFileSync(f, 'utf8');
const re = /e\.exports\[?"([^"]+)_study"\]?=\[?"([^"]*)"\]?/g;
const map = {};
let m;
while ((m = re.exec(s))) map[m[1]] = m[2];
const names = Object.keys(map).sort();
console.log('locale study names:', names.length);
const needles = ['Auto Key Levels', 'Auto Fib Retracement', 'Moon Phases', 'Ulcer Index', 'Technical Ratings', 'Cumulative Volume Delta', 'Chandelier Exit', 'Woodies CCI', 'Session Volume', 'Volume Delta'];
needles.forEach(n => {
  const hit = Object.keys(map).find(k => k.toLowerCase() === n.toLowerCase());
  console.log((hit ? 'FOUND ' : 'MISS  ') + n + (hit ? '  => ' + JSON.stringify(map[hit]) : ''));
});
fs.writeFileSync('tmp-locale-study-names.json', JSON.stringify(names, null, 2));
console.log('\nwrote tmp-locale-study-names.json');
console.log('\nsample first 40:');
names.slice(0, 40).forEach(x => console.log('  ' + x));
