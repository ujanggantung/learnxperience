import "dotenv/config";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import * as schema from "../lib/db/schema";
import { opportunities, topics, sources } from "../lib/db/schema";
import { topicSeed } from "../lib/seed/topics";
import type { OppSeed } from "../lib/seed/types";
import { beasiswaDn } from "../lib/seed/data/beasiswa-dn";
import { beasiswaLn } from "../lib/seed/data/beasiswa-ln";
import { lombaSiswa } from "../lib/seed/data/lomba-siswa";
import { lombaMahasiswa } from "../lib/seed/data/lomba-mahasiswa";

const FEATURED = new Set([
  "kip-kuliah", "lpdp-dalam-negeri", "beasiswa-pendidikan-indonesia-doktor",
  "djarum-beasiswa-plus", "lpdp-beasiswa-luar-negeri", "chevening-scholarship",
  "australia-awards-scholarships", "mext-scholarship",
  "osn-sma", "pkm-pimnas", "gemastik", "fls3n", "icpc-asia-jakarta", "lks-smk",
  "world-scholars-cup", "peksiminas",
]);

const SOURCE_SEED = [
  { id: "lpdp", name: "LPDP Kemenkeu", url: "https://lpdp.kemenkeu.go.id", adapter: "manual", kind: "beasiswa", country: "Indonesia" },
  { id: "bpi", name: "Beasiswa Pendidikan Indonesia", url: "https://beasiswa.kemdikbud.go.id", adapter: "manual", kind: "beasiswa", country: "Indonesia" },
  { id: "simbelmawa", name: "Simbelmawa Kemdiktisaintek", url: "https://simbelmawa.kemdiktisaintek.go.id", adapter: "generic-list", selector: "a[href*='/portal/']", kind: "lomba", country: "Indonesia" },
  { id: "puspresnas", name: "Puspresnas", url: "https://puspresnas.kemdikbud.go.id", adapter: "manifest", kind: "lomba", country: "Indonesia" },
  { id: "daad", name: "DAAD", url: "https://www.daad.de/en/", adapter: "manual", kind: "beasiswa", country: "Jerman" },
  { id: "chevening", name: "Chevening", url: "https://www.chevening.org", adapter: "manual", kind: "beasiswa", country: "Inggris" },
  { id: "aminef", name: "AMINEF Fulbright", url: "https://aminef.or.id", adapter: "manual", kind: "beasiswa", country: "Amerika Serikat" },
  { id: "australia-awards", name: "Australia Awards Indonesia", url: "https://www.australiaawardsindonesia.org", adapter: "manual", kind: "beasiswa", country: "Australia" },
];

function dedupe(list: OppSeed[]) {
  const seen = new Map<string, OppSeed>();
  for (const item of list) {
    if (seen.has(item.slug)) {
      console.warn(`  ! slug duplikat dilewati: ${item.slug}`);
      continue;
    }
    seen.set(item.slug, item);
  }
  return [...seen.values()];
}

async function main() {
  const all = dedupe([...beasiswaDn, ...beasiswaLn, ...lombaSiswa, ...lombaMahasiswa]);
  const now = new Date();

  console.log(`• Menyiapkan ${all.length} item (${beasiswaDn.length} beasiswa DN, ${beasiswaLn.length} beasiswa LN, ${lombaSiswa.length} lomba siswa, ${lombaMahasiswa.length} lomba mahasiswa)`);

  // Validasi wajib
  const problems: string[] = [];
  for (const o of all) {
    if (!o.title?.trim()) problems.push(`${o.slug}: title kosong`);
    if (!o.summary?.trim()) problems.push(`${o.slug}: summary kosong`);
    if (o.summary && o.summary.length > 200) problems.push(`${o.slug}: summary ${o.summary.length} char`);
    if (!o.registrationUrl?.startsWith("http")) problems.push(`${o.slug}: registrationUrl invalid`);
    if (!o.sourceUrl?.startsWith("http")) problems.push(`${o.slug}: sourceUrl invalid`);
    if (!o.levels?.length) problems.push(`${o.slug}: levels kosong`);
    if (!o.deadline && !o.deadlineNote) problems.push(`${o.slug}: deadline null tanpa deadlineNote`);
  }
  if (problems.length) {
    console.error("✗ Validasi gagal:\n" + problems.map((p) => "  - " + p).join("\n"));
    process.exit(1);
  }

  const url = process.env.DATABASE_URL;
  const remote = !!url && /^postgres(ql)?:\/\//.test(url) && !/localhost|127\.0\.0\.1/.test(url);
  let db: any;
  let close: () => Promise<void> = async () => {};

  if (remote) {
    if (url.includes("neon.tech")) {
      db = drizzleNeon(neon(url), { schema });
    } else {
      const { Pool } = await import("pg");
      const { drizzle } = await import("drizzle-orm/node-postgres");
      const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });
      db = drizzle(pool, { schema });
      close = async () => { await pool.end(); };
    }
  } else {
    const { mkdirSync } = await import("node:fs");
    mkdirSync(".data", { recursive: true });
    const client = new PGlite(process.env.PGLITE_PATH ?? ".data/pg");
    await client.waitReady;
    db = drizzle(client, { schema });
    close = async () => { await client.close(); };
  }

  // Topik
  for (const t of topicSeed) {
    await db.insert(topics).values(t).onConflictDoUpdate({
      target: topics.slug,
      set: { name: t.name, kind: t.kind, description: t.description },
    });
  }
  console.log(`✓ ${topicSeed.length} topik`);

  // Sumber
  for (const s of SOURCE_SEED) {
    await db.insert(sources).values(s).onConflictDoUpdate({
      target: sources.id,
      set: { name: s.name, url: s.url, adapter: s.adapter, kind: s.kind },
    });
  }
  console.log(`✓ ${SOURCE_SEED.length} sumber`);

  // Opportunities
  for (const o of all) {
    const row = {
      slug: o.slug,
      type: o.type,
      title: o.title,
      summary: o.summary.slice(0, 200),
      descriptionMd: o.descriptionMd,
      organizerName: o.organizerName,
      organizerUrl: o.organizerUrl ?? null,
      levels: o.levels,
      scope: o.scope,
      country: o.country,
      city: o.city ?? null,
      mode: o.mode,
      topics: o.topics ?? [],
      deadline: o.deadline ?? null,
      deadlineNote: o.deadlineNote ?? null,
      opensAt: o.opensAt ?? null,
      eventStart: o.eventStart ?? null,
      eventEnd: o.eventEnd ?? null,
      prizeText: o.prizeText ?? null,
      prizeAmountIdr: o.prizeAmountIdr ?? null,
      isFree: o.isFree,
      feeAmountIdr: o.feeAmountIdr ?? null,
      fundingType: o.fundingType ?? null,
      benefitsMd: o.benefitsMd ?? null,
      requirementsMd: o.requirementsMd ?? null,
      registrationUrl: o.registrationUrl,
      sourceUrl: o.sourceUrl,
      contactText: o.contactText ?? null,
      status: "published" as const,
      featured: FEATURED.has(o.slug),
      verifiedAt: now,
      updatedAt: now,
    };

    await db.insert(opportunities).values(row).onConflictDoUpdate({
      target: opportunities.slug,
      set: { ...row, updatedAt: now },
    });
  }

  await close();
  console.log(`✓ ${all.length} item dipublikasikan`);
  console.log(`✓ ${all.filter((o) => FEATURED.has(o.slug)).length} item ditandai "pilihan"`);
}

main().catch((err) => {
  console.error("✗ Seed gagal:", err);
  process.exit(1);
});
