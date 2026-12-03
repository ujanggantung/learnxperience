# Learn Xperience

Katalog **lomba & beasiswa** dalam dan luar negeri untuk SD, SMP, SMA/SMK, D3, S1, S2, dan S3.
Situs publik, Bahasa Indonesia, mobile-first, tanpa login.

- **Live:** https://ujanggantung.github.io/learnxperience/
- **Hosting:** GitHub Pages (gratis, statis)
- **Data:** `lib/generated/*.json` (hasil export dari database PGlite saat build)
- **Filter:** jalan di browser — instan, bisa dibagikan lewat URL

## Cara kerja singkat

```
scripts/seed.ts  →  PGlite (.data/pg)  →  scripts/export-dataset.ts  →  lib/generated/*.json
                                                                       public/{sitemap,feed,ics,api}
                                                    ↓
                                          next build (static export) → out/ → GitHub Pages
```

Tidak ada server dan tidak ada database di produksi: seluruh halaman di-prerender saat build,
pencarian/filter dieksekusi di browser dari `cards.json` (±60 KB).

## Mulai lokal

```bash
npm install
npm run db:migrate      # buat skema di .data/pg
npm run db:seed         # isi data awal
npm run data:export     # tulis lib/generated/*.json + public/api, sitemap, feed, ics
npm run dev             # http://localhost:3000
```

Setelah mengubah data seed:

```bash
npm run db:reset        # migrate --reset + seed
npm run data:export
```

## Deploy

Push ke `main` → GitHub Actions (`.github/workflows/deploy.yml`) menjalankan
migrate → seed → export → build → publish ke Pages. Ada cron harian 01:30 WIB
supaya status deadline tetap segar.

Build manual:

```bash
NEXT_PUBLIC_BASE_PATH=/learnxperience \
NEXT_PUBLIC_SITE_URL=https://ujanggantung.github.io/learnxperience \
npx next build
```

> Turbopack butuh junction/symlink; di drive `H:` (tanpa symlink) build harus
> jalan di drive lain atau di CI. `npm run build` sudah memakai `--webpack`.

## Struktur

| Path | Isi |
| --- | --- |
| `app/` | Route App Router (semua statis) |
| `components/` | UI: kartu, filter, kalender, detail |
| `lib/seed/` | Data mentah lomba & beasiswa |
| `lib/generated/` | Dataset hasil export (dipakai saat build) |
| `lib/db/` | Skema Drizzle + koneksi PGlite |
| `scripts/` | migrate, seed, export, verify-links, stats |
| `public/` | aset statis, `api/v1/*.json`, `ics/`, `sitemap.xml`, `feed.xml` |

## Kualitas data

- Setiap item punya `sourceUrl` (halaman resmi) + `verifiedAt`.
- `npm run verify:links` mengecek semua link dan menandai yang mati.
- `npm run db:stats` ringkasan jumlah per jenjang/scope.
- Info yang sudah tutup tetap tampil sebagai arsip dengan label jelas.

## API publik (statis)

- `GET /api/v1/opportunities.json` — daftar semua item
- `GET /api/v1/detail/<slug>.json` — detail per item
- `GET /ics/semua.ics` — kalender semua deadline (`lomba.ics`, `beasiswa.ics`, `<slug>.ics`)

Lisensi data: CC BY 4.0 — silakan pakai dengan menyebut sumber.
