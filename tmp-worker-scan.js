// Extract the study registry from the worker bundle.
const fs = require('fs');
const f = 'terminal/goat_library/bundles/chartapi-local-backend.worker.675427229ac409c2671e.js';
const s = fs.readFileSync(f, 'utf8');

// Show context around the first few 'shortDescription' and 'goat-basicstudies'
function ctx(needle, n, before, after) {
  let i = -1, c = 0;
  while ((i = s.indexOf(needle, i + 1)) !== -1 && c < n) {
    console.log('--- ' + needle + ' #' + c + ' @' + i + ' ---');
    console.log(s.slice(Math.max(0, i - before), i + after).replace(/\n/g, ' '));
    c++;
  }
}
ctx('shortDescription', 3, 160, 160);
console.log('\n=====================\n');
ctx('goat-basicstudies-1', 3, 200, 120);
console.log('\n=====================\n');
// Find how study ids appear: look for a distinctive id pair
['Bollinger Bands', 'Relative Strength Index', 'SuperTrend', 'PivotPointsStandard'].forEach(n => {
  const i = s.indexOf(n);
  console.log(n, '@', i);
  if (i >= 0) console.log('   ' + s.slice(Math.max(0, i - 120), i + 120).replace(/\n/g, ' '));
});
