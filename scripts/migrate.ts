import "dotenv/config";
import fs from "node:fs";

async function main() {
  const reset = process.argv.includes("--reset");
  const url = process.env.DATABASE_URL;
  const remote = !!url && /^postgres(ql)?:\/\//.test(url) && !/localhost|127\.0\.0\.1/.test(url);

  if (reset) {
    const dir = process.env.PGLITE_PATH ?? ".data/pg";
    if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
    console.log(`• Data lokal dihapus (${dir})`);
  }

  if (remote) {
    if (url.includes("neon.tech")) {
      const { neon } = await import("@neondatabase/serverless");
      const { drizzle } = await import("drizzle-orm/neon-http");
      const { migrate } = await import("drizzle-orm/neon-http/migrator");
      await migrate(drizzle(neon(url)), { migrationsFolder: "./drizzle" });
    } else {
      const { Pool } = await import("pg");
      const { drizzle } = await import("drizzle-orm/node-postgres");
      const { migrate } = await import("drizzle-orm/node-postgres/migrator");
      const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });
      await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
      await pool.end();
    }
    console.log("✓ Migrasi diterapkan ke database remote");
    return;
  }

  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  fs.mkdirSync(".data", { recursive: true });
  const client = new PGlite(process.env.PGLITE_PATH ?? ".data/pg");
  await client.waitReady;
  await migrate(drizzle(client), { migrationsFolder: "./drizzle" });
  await client.close();
  console.log("✓ Migrasi diterapkan ke PGlite lokal (.data/pg)");
}

main().catch((err) => {
  console.error("✗ Migrasi gagal:", err);
  process.exit(1);
});
