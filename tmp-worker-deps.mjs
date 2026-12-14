// Analyze which chunk ids the (new-build) Monaco workers import, and resolve
// their live filenames so we can mirror them under the names the worker asks for.
import fs from "node:fs";

const workerFiles = [
  "C:/Users/Trading/AppData/Local/Temp/opencode/goat-monaco-new/lsp.worker.d2b27dd6ae1b8cef8fa2.js",
  "C:/Users/Trading/AppData/Local/Temp/opencode/goat-monaco-new/editor.worker.91051dc39dae6db61da5.js",
];
const bundlesDir = "C:/Users/Trading/Documents/Default Project/_captures/goat-app-mirror-dataonly/static.goat.com/static/bundles";

const rt = await (await fetch("https://static.goat.com/static/bundles/runtime.263e0b9da5ccc5d05984.js")).text();

const nameMap = {};   // id -> name
for (const m of rt.matchAll(/(\d+):"([a-z][a-z0-9.\-]+)"/g)) {
  if (/^[0-9a-f]{20}$/.test(m[2])) continue;       // skip hashes
  nameMap[m[1]] = m[2];
}
const hashMap = {};   // id -> hash
for (const m of rt.matchAll(/(\d+):"([0-9a-f]{20})"/g)) hashMap[m[1]] = m[2];

function resolve(id){
  // locale chunk?
  const loc = rt.match(new RegExp(id + '===e\\)return"__LANG__\\."\\+e\\+"\\.([0-9a-f]{20})'));
  const loc2 = rt.match(new RegExp('__LANG__\\.' + id + '\\.([0-9a-f]{20})'));
  if (loc || loc2) return "en." + id + "." + (loc?loc[1]:loc2[1]) + ".js";
  const nm = nameMap[id];
  const h = hashMap[id];
  if (nm && h) return nm + "." + h + ".js";
  if (h) return id + "." + h + ".js";
  return null;
}

const wanted = new Map();
for (const wf of workerFiles){
  if (!fs.existsSync(wf)) continue;
  const t = fs.readFileSync(wf, "utf8");
  for (const m of t.matchAll(/\.e\((\d+)\)/g)) wanted.set(m[1], resolve(m[1]));
}

const rows = [...wanted.entries()].map(([id, file]) => {
  const exists = file ? fs.existsSync(bundlesDir + "/" + file) : false;
  return { id, file, exists };
});
console.log(JSON.stringify(rows, null, 1));
console.log("MISSING:", rows.filter(r=>r.file && !r.exists).map(r=>r.file).join("\n"));
