import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzlePglite, type PgliteDatabase } from "drizzle-orm/pglite";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Satu entry point DB.
 * - DATABASE_URL remote (Neon/Postgres) → driver jaringan.
 * - Selain itu → PGlite embedded di .data/pg (tanpa Docker/instalasi DB).
 *   Catatan: PGlite itu single-process, jadi `npm run db:seed` harus
 *   dijalankan saat dev server mati.
 */
type DB = PgliteDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __lxDb?: DB };

function isRemote(url: string | undefined): url is string {
  return !!url && /^postgres(ql)?:\/\//.test(url) && !/localhost|127\.0\.0\.1/.test(url);
}

function createDb(): DB {
  const url = process.env.DATABASE_URL;

  if (isRemote(url)) {
    if (!url.includes("neon.tech")) {
      throw new Error(
        "DATABASE_URL remote non-Neon belum didukung driver bawaan. Pakai Neon, atau tambahkan driver pg di lib/db/index.ts.",
      );
    }
    return drizzleNeon(neon(url), { schema }) as unknown as DB;
  }

  const client = new PGlite(process.env.PGLITE_PATH ?? ".data/pg");
  return drizzlePglite(client, { schema });
}

export const db: DB = globalForDb.__lxDb ?? createDb();
if (process.env.NODE_ENV !== "production") globalForDb.__lxDb = db;

export * from "./schema";
