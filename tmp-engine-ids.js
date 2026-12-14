// Extract every study id the worker's study library can compute.
const fs = require('fs');
const f = 'terminal/goat_library/bundles/chartapi-local-backend.worker.675427229ac409c2671e.js';
const s = fs.readFileSync(f, 'utf8');

const ids = new Set();
const re = /id:"([^"]+@goat-[a-z]+-[0-9]+!?)"/g;
let m;
while ((m = re.exec(s))) ids.add(m[1]);

// also name fields near metainfo
const names = new Set();
const re2 = /name:"([^"]{1,60})",metainfo:\{/g;
while ((m = re2.exec(s))) names.add(m[1]);

const arr = [...ids].sort();
console.log('distinct study ids in worker:', arr.length);
arr.forEach(x => console.log(x));
console.log('\ndistinct names:', names.size);

fs.writeFileSync('tmp-engine-ids.json', JSON.stringify(arr, null, 2));
console.log('\nwrote tmp-engine-ids.json');
