const fs = require('fs');
const t = JSON.parse(fs.readFileSync('data/duka-instruments.json', 'utf8')).instruments;
const groups = ['America', 'Europe', 'Asia / Pacific', 'Energy', 'Agricultural', 'Bonds (CFD)', 'ETF (CFD)', 'Africa'];
for (const g of groups) {
  const rows = Object.values(t).filter((x) => x.g === g);
  console.log('=== ' + g + ' (' + rows.length + ')');
  console.log(rows.map((x) => x.n).join(' | '));
}
