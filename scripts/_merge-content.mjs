// Integrasi hasil riset konten (batch-a/b/c.json) ke file seed lomba.
// Hanya menyuntik benefitsMd/requirementsMd; item dengan null di-skip.
import fs from "node:fs";
import path from "node:path";

const dir = "C:/Users/zulkarnain/AppData/Local/hermes/profiles/telegram/cache/scratch/";
const items = [
  ...JSON.parse(fs.readFileSync(dir + "batch-a.json")),
  ...JSON.parse(fs.readFileSync(dir + "batch-b.json")),
  ...JSON.parse(fs.readFileSync(dir + "batch-c.json")),
];
const files = ["lib/seed/data/lomba-siswa.ts", "lib/seed/data/lomba-mahasiswa.ts"];
const cache = new Map(files.map((f) => [f, fs.readFileSync(f, "utf8")]));

let done = 0, skipped = [], missing = [];
for (const it of items) {
  const target = files.find((f) => cache.get(f).includes(`slug: "${it.slug}"`));
  if (!target) { missing.push(it.slug); continue; }
  let text = cache.get(target);
  const re = new RegExp(`slug: "${it.slug}",[\\s\\S]*?\\n  },`);
  const m = text.match(re);
  if (!m) { missing.push(it.slug + " (block)"); continue; }
  const add = [];
  if (it.benefitsMd) add.push("    benefitsMd: " + JSON.stringify(it.benefitsMd) + ",");
  if (it.requirementsMd) add.push("    requirementsMd: " + JSON.stringify(it.requirementsMd) + ",");
  if (!add.length) { skipped.push(it.slug); continue; }
  const block = m[0].replace(/\n  },/, "\n" + add.join("\n") + "\n  },");
  cache.set(target, text = text.replace(m[0], block));
  fs.writeFileSync(target, text);
  done++;
}
console.log("total:", items.length, "| integrated:", done, "| skipped(null):", JSON.stringify(skipped), "| missing:", JSON.stringify(missing));
