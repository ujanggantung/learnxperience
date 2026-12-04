import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "../lib/db/schema";
import { lombaSiswa } from "../lib/seed/data/lomba-siswa";
import { lombaMahasiswa } from "../lib/seed/data/lomba-mahasiswa";

async function main() {
  const client = new PGlite(".data/pg");
  await client.waitReady;
  const db = drizzle(client, { schema });

  const rows = await db
    .select({
      slug: schema.opportunities.slug,
      ben: schema.opportunities.benefitsMd,
      req: schema.opportunities.requirementsMd,
    })
    .from(schema.opportunities);

  console.log(`DB rows: ${rows.length}`);
  console.log(`  benefits terisi    : ${rows.filter((r) => r.ben).length}`);
  console.log(`  requirements terisi: ${rows.filter((r) => r.req).length}`);

  const seedAll = [...lombaSiswa, ...lombaMahasiswa];
  console.log(`\nSeed lomba: ${seedAll.length}`);
  console.log(`  seed punya benefitsMd    : ${seedAll.filter((o) => o.benefitsMd).length}`);
  console.log(`  seed punya requirementsMd: ${seedAll.filter((o) => o.requirementsMd).length}`);

  const lost = seedAll.filter((o) => {
    const row = rows.find((r) => r.slug === o.slug);
    return o.benefitsMd && row && !row.ben;
  });
  console.log(`\nHILANG (seed ada, DB null): ${lost.length}`);
  for (const l of lost.slice(0, 40)) console.log(`  - ${l.slug}`);

  const trulyEmpty = seedAll.filter((o) => !o.benefitsMd);
  console.log(`\nMEMANG KOSONG di seed (benefits): ${trulyEmpty.length}`);
  for (const t of trulyEmpty) console.log(`  - ${t.slug}`);

  await client.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
