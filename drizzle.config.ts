import { defineConfig } from "drizzle-kit";
import "dotenv/config";

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    // Tidak dipakai saat `generate`; hanya untuk `push`/`studio`.
    url: process.env.DATABASE_URL ?? "postgres://localhost:5432/placeholder",
  },
  verbose: true,
  strict: true,
});
