/**
 * Export isi database ke dataset statis yang dipakai build produksi.
 *
 *   npm run data:export
 *
 * Hasil:
 *   lib/generated/items.json          — semua item published (detail lengkap)
 *   lib/generated/cards.json          — versi ringkas untuk kartu & filter klien
 *   lib/generated/topics.json         — daftar topik
 *   public/api/v1/opportunities.json  — API statis (list)
 *   public/api/v1/detail/<slug>.json  — API statis (detail)
 *   public/sitemap.xml, public/feed.xml
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "../lib/db/schema";
import { topics } from "../lib/db/schema";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ujanggantung.github.io/learnxperience";
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Learn Xperience";

const OUT = "lib/generated";
const PUBLIC = "public";

function iso(v: unknown): string | null {
  if (!v) return null;
  if (v instanceof Date) return v.toISOString();
  return String(v);
}

type Row = typeof schema.opportunities.$inferSelect;

function card(r: Row) {
  return {
    id: r.id,
    slug: r.slug,
    type: r.type,
    title: r.title,
    summary: r.summary,
    levels: r.levels,
    scope: r.scope,
    country: r.country,
    city: r.city,
    mode: r.mode,
    topics: r.topics,
    deadline: r.deadline,
    deadlineNote: r.deadlineNote,
    isFree: r.isFree,
    fundingType: r.fundingType,
    prizeText: r.prizeText,
    organizerName: r.organizerName,
    featured: r.featured,
    verifiedAt: iso(r.verifiedAt),
  };
}

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Buang kolom hitungan yang belum dipakai (selalu 0) dari output publik. */
function stripCounters<T extends { viewCount: number; saveCount: number }>(r: T) {
  const { viewCount: _v, saveCount: _s, ...rest } = r;
  return rest;
}

async function main() {
  const client = new PGlite(process.env.PGLITE_PATH ?? ".data/pg");
  await client.waitReady;
  const db = drizzle(client, { schema });

  const rows = await db.select().from(schema.opportunities);

  // Gabungkan hasil cek tautan terakhir (persisten, selamat dari db:reset).
  const linkStatusPath = path.join("lib", "seed", "link-status.json");
  let linkStatus: Record<string, { status: "ok" | "broken" | "unknown"; checkedAt: string }> = {};
  if (fs.existsSync(linkStatusPath)) {
    try {
      linkStatus = JSON.parse(fs.readFileSync(linkStatusPath, "utf8"));
    } catch {
      linkStatus = {};
    }
  }
  for (const r of rows) {
    const saved = linkStatus[r.slug];
    if (saved) {
      r.linkStatus = saved.status;
      r.linkCheckedAt = new Date(saved.checkedAt);
    }
  }
  const published = rows
    .filter((r) => r.status === "published")
    .sort((a, b) => {
      const key = (d: string | null) => (d ? 0 : 1);
      if (key(a.deadline) !== key(b.deadline)) return key(a.deadline) - key(b.deadline);
      return (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999");
    });

  const topicRows = await db.select().from(topics);

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "items.json"), JSON.stringify(published.map(stripCounters)));
  fs.writeFileSync(path.join(OUT, "cards.json"), JSON.stringify(published.map(card)));
  fs.writeFileSync(
    path.join(OUT, "topics.json"),
    JSON.stringify(topicRows.map((t) => ({ slug: t.slug, name: t.name, kind: t.kind, description: t.description }))),
  );

  // API statis
  const apiDir = path.join(PUBLIC, "api/v1");
  fs.mkdirSync(path.join(apiDir, "detail"), { recursive: true });
  const list = published.map((r) => ({
    slug: r.slug,
    type: r.type,
    title: r.title,
    summary: r.summary,
    levels: r.levels,
    scope: r.scope,
    country: r.country,
    deadline: r.deadline,
    is_free: r.isFree,
    funding_type: r.fundingType,
    organizer: r.organizerName,
    registration_url: r.registrationUrl,
    source_url: r.sourceUrl,
    verified_at: iso(r.verifiedAt),
    updated_at: iso(r.updatedAt),
  }));
  fs.writeFileSync(
    path.join(apiDir, "opportunities.json"),
    JSON.stringify({ meta: { total: list.length, generated_at: new Date().toISOString(), license: "CC BY 4.0" }, data: list }, null, 1),
  );
  for (const r of published) {
    const detail = { ...stripCounters(r), api_url: `${SITE}/api/v1/detail/${r.slug}.json` };
    fs.writeFileSync(path.join(apiDir, "detail", `${r.slug}.json`), JSON.stringify(detail, null, 1));
  }

  // sitemap
  const today = new Date().toISOString().slice(0, 10);
  const urls: { loc: string; pri: string }[] = [
    { loc: "/", pri: "1.0" },
    { loc: "/lomba/", pri: "0.9" },
    { loc: "/beasiswa/", pri: "0.9" },
    { loc: "/kalender/", pri: "0.8" },
    { loc: "/cari/", pri: "0.6" },
    { loc: "/tentang/", pri: "0.4" },
  ];
  for (const l of ["sd", "smp", "sma", "smk", "d3", "s1", "s2", "s3", "guru", "umum"]) urls.push({ loc: `/jenjang/${l}/`, pri: "0.7" });
  for (const t of topicRows) urls.push({ loc: `/topik/${t.slug}/`, pri: "0.6" });
  for (const r of published) urls.push({ loc: `/${r.type}/${r.slug}/`, pri: "0.8" });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.pri}</priority></url>`)
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(PUBLIC, "sitemap.xml"), sitemap);

  // RSS
  const feedItems = [...published]
    .sort((a, b) => (iso(b.verifiedAt) ?? "").localeCompare(iso(a.verifiedAt) ?? ""))
    .slice(0, 50)
    .map(
      (r) => `    <item>
      <title>${xmlEscape(r.title)}</title>
      <link>${SITE}/${r.type}/${r.slug}/</link>
      <guid isPermaLink="true">${SITE}/${r.type}/${r.slug}/</guid>
      <pubDate>${new Date(iso(r.verifiedAt) ?? Date.now()).toUTCString()}</pubDate>
      <description>${xmlEscape(r.summary)}</description>
    </item>`,
    )
    .join("\n");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${SITE_NAME} — Lomba &amp; Beasiswa</title>
    <link>${SITE}/</link>
    <description>Katalog lomba dan beasiswa dalam &amp; luar negeri, terverifikasi.</description>
    <language>id</language>
${feedItems}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(PUBLIC, "feed.xml"), feed);

  // ICS statis (semua, per tipe, per item)
  const { buildIcs } = await import("../lib/ics");
  const icsDir = path.join(PUBLIC, "ics");
  fs.mkdirSync(icsDir, { recursive: true });
  const icsSource = published as unknown as Parameters<typeof buildIcs>[0];
  fs.writeFileSync(path.join(icsDir, "semua.ics"), buildIcs(icsSource, SITE, `${SITE_NAME} — Semua deadline`));
  fs.writeFileSync(
    path.join(icsDir, "lomba.ics"),
    buildIcs(icsSource.filter((o) => o.type === "lomba"), SITE, `${SITE_NAME} — Lomba`),
  );
  fs.writeFileSync(
    path.join(icsDir, "beasiswa.ics"),
    buildIcs(icsSource.filter((o) => o.type === "beasiswa"), SITE, `${SITE_NAME} — Beasiswa`),
  );
  for (const r of published) {
    fs.writeFileSync(path.join(icsDir, `${r.slug}.ics`), buildIcs([r] as unknown as Parameters<typeof buildIcs>[0], SITE, r.title));
  }

  await client.close();
  console.log(`✓ Export selesai: ${published.length} item (${published.filter((r) => r.type === "lomba").length} lomba, ${published.filter((r) => r.type === "beasiswa").length} beasiswa), ${topicRows.length} topik`);
}

main().catch((e) => {
  console.error("✗ Export gagal:", e);
  process.exit(1);
});
