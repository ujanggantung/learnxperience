import "dotenv/config";
import { sql } from "drizzle-orm";
import { db, opportunities } from "../lib/db";

async function main() {
  const totals = await db
    .select({
      total: sql<number>`count(*)::int`,
      lomba: sql<number>`count(*) filter (where type = 'lomba')::int`,
      beasiswa: sql<number>`count(*) filter (where type = 'beasiswa')::int`,
      open: sql<number>`count(*) filter (where deadline is null or deadline >= current_date)::int`,
      closed: sql<number>`count(*) filter (where deadline < current_date)::int`,
      rolling: sql<number>`count(*) filter (where deadline is null)::int`,
      featured: sql<number>`count(*) filter (where featured)::int`,
    })
    .from(opportunities)
    .where(sql`status = 'published'`);

  const byLevel = await db.execute(sql`
    select lvl as level, count(*)::int as n
    from opportunities, unnest(levels) as lvl
    where status = 'published'
    group by lvl order by n desc
  `);

  const byScope = await db
    .select({ scope: opportunities.scope, n: sql<number>`count(*)::int` })
    .from(opportunities)
    .where(sql`status = 'published'`)
    .groupBy(opportunities.scope);

  console.log("=== TOTAL ===");
  console.table(totals[0]);
  console.log("=== PER LEVEL ===");
  console.table((byLevel as unknown as { rows: unknown[] }).rows ?? byLevel);
  console.log("=== PER SCOPE ===");
  console.table(byScope);
  process.exit(0);
}

main();
