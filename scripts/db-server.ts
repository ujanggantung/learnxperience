import "dotenv/config";
import fs from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

/**
 * Menjalankan PGlite sebagai server Postgres lokal di 127.0.0.1:5432.
 * Dipakai karena Next.js (Turbopack/webpack) tidak bisa membundel/membuka
 * PGlite langsung di drive yang tidak mendukung symlink/readlink.
 */
async function main() {
  fs.mkdirSync(".data", { recursive: true });
  const dir = process.env.PGLITE_PATH ?? ".data/pg";
  const port = Number(process.env.PGLITE_PORT ?? 5432);

  const db = new PGlite(dir);
  await db.waitReady;

  const server = new PGLiteSocketServer({ db, port, host: "127.0.0.1" });
  await server.start();
  console.log(`✓ PGlite siap di postgres://postgres:postgres@127.0.0.1:${port}/postgres`);
  console.log(`  data: ${dir}`);

  const shutdown = async () => {
    console.log("\n• Mematikan server DB…");
    await server.stop();
    await db.close();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error("✗ Gagal menjalankan server DB:", err);
  process.exit(1);
});
