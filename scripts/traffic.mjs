#!/usr/bin/env node
/**
 * Analytics gratis tanpa akun pihak ketiga: baca trafik GitHub Pages
 * lewat GitHub Traffic API (butuh push access — jalankan via `gh` CLI).
 *
 *   npm run stats:traffic
 *
 * Catatan: GitHub hanya menyimpan data 14 hari terakhir dan hanya
 * menghitung trafik yang terekam (tanpa JS, privasi penuh).
 */
import { execFileSync } from "node:child_process";

const REPO = process.env.GH_REPO ?? "ujanggantung/learnxperience";

function gh(path) {
  return JSON.parse(
    execFileSync("gh", ["api", `repos/${REPO}/${path}`], { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 }),
  );
}

try {
  const views = gh("traffic/views");
  const days = views.views.filter((d) => d.count > 0);
  const total = days.reduce((a, d) => a + d.count, 0);
  const uniques = days.reduce((a, d) => a + d.uniques, 0);
  console.log(`Trafik 14 hari terakhir (GitHub Pages, ${REPO})`);
  console.log(`  Total page-view : ${total}`);
  console.log(`  Pengunjung unik : ${uniques}`);
  if (days.length) {
    console.log("  Per hari:");
    for (const d of days) {
      console.log(`    ${d.timestamp.slice(0, 10)}  ${String(d.count).padStart(5)} views  ${String(d.uniques).padStart(4)} unik`);
    }
  } else {
    console.log("  (belum ada trafik tercatat)");
  }

  const paths = gh("traffic/popular/paths");
  if (paths.length) {
    console.log("\nHalaman terpopuler:");
    for (const p of paths) console.log(`  ${String(p.count).padStart(5)}x  ${p.path}`);
  }
  const referrers = gh("traffic/popular/referrers");
  if (referrers.length) {
    console.log("\nSumber trafik:");
    for (const r of referrers) console.log(`  ${String(r.count).padStart(5)}x  ${r.referrer}`);
  }
} catch (err) {
  console.error("Gagal membaca trafik:", err.message);
  process.exit(1);
}
