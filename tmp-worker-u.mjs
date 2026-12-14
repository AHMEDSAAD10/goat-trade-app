import fs from "node:fs";
import path from "node:path";

const worker = "C:/Users/Trading/Documents/Default Project/_captures/goat-app-mirror-dataonly/static.goat.com/static/bundles/lsp.worker.2680a852f054b75094a4.js";
const dest = "C:/Users/Trading/Documents/Default Project/_captures/goat-app-mirror-dataonly/static.goat.com/static/bundles";
const t = fs.readFileSync(worker, "utf8");

// worker's _.u if-chain:  <id>===e?e+"<file>"  or  <id>===e?"<file>"
const map = {};
for (const m of t.matchAll(/(\d+)===e\?(?:e\+"(\.[0-9a-f]+\.js)"|"([0-9a-f]+\.[0-9a-f]+\.js)")/g)) {
  map[m[1]] = m[1] + (m[2] || "") + (m[2] ? "" : "");
  if (m[3]) map[m[1]] = m[3];
}
// the entry deps
const deps = (t.match(/r\.O\(void 0,\[([0-9, ]+)\]/) || [,""])[1].split(",").map(s=>s.trim()).filter(Boolean);
console.log("entry deps:", deps);
console.log("map size:", Object.keys(map).length);

const missing = [];
for (const id of deps) {
  const f = map[id];
  if (!f) { console.log("no filename for id", id); continue; }
  const exists = fs.existsSync(path.join(dest, f));
  console.log(`  ${id} -> ${f} ${exists ? "[have]" : "[MISSING]"}`);
  if (!exists) missing.push(f);
}
fs.writeFileSync(path.join(dest, "../tmp-missing2.txt"), missing.join("\n"));
console.log("MISSING:", missing.join(" "));
