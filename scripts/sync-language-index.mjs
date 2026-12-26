// Run: node scripts/sync-language-index.mjs
import { readFileSync, writeFileSync } from "node:fs";
const root = new URL("../", import.meta.url);
const data = JSON.parse(readFileSync(new URL("data/languages.json", root), "utf8"));
const file = new URL("index.html", root);
const escape = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const seen = new Set();
for (const x of data) {
  if (!/^lang-\d+$/.test(x.id) || seen.has(x.id) || typeof x.name !== "string") {
    throw new Error("Invalid or duplicate language entry: " + x.id);
  }
  seen.add(x.id);
}
const rows = data.map(x => `<li><a href="languages/${escape(x.id)}.html">${escape(x.name)}</a><small>${escape(x.status)}</small><p>${escape(x.description)}</p></li>`).join("\n");
const block = `<!-- language-index:start -->\n<p id="count">收录条目：${data.length} / ${data.length}</p>\n<ul id="list">\n${rows}\n</ul>\n<!-- language-index:end -->`;
const html = readFileSync(file, "utf8");
const region = /<!-- language-index:start -->[\s\S]*?<!-- language-index:end -->/g;
if ([...html.matchAll(region)].length !== 1) throw new Error("Missing or duplicate language-index markers");
const next = html.replace(region, () => block);
if (process.argv.includes("--check")) {
  if (next !== html) throw new Error("Static language index is out of date");
} else {
  writeFileSync(file, next);
}
