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

**Cara resmi (dipakai sekarang): branch `gh-pages`.**

```bash
bash scripts/deploy-pages.sh
```

Script itu menyalin proyek ke drive C:, menjalankan `data:export` + `next build`,
lalu force-push `out/` ke branch `gh-pages` — Pages repo ini diset ke
`gh-pages` / root. Tidak butuh GitHub Actions, jadi tidak butuh token scope `workflow`.
Tunggu ±30–60 detik setelah push, lalu cek https://ujanggantung.github.io/learnxperience/.

> Kenapa bukan Actions? Workflow `.github/workflows/*` hanya bisa di-push kalau token
> punya scope `workflow` (`gh auth refresh -s workflow`). Kalau nanti scope itu
> ditambahkan, workflow CI bisa dipakai lagi dan script ini jadi cadangan.

Build manual:

```bash
NEXT_PUBLIC_BASE_PATH=/learnxperience \
NEXT_PUBLIC_SITE_URL=https://ujanggantung.github.io/learnxperience \
npx next build --webpack
```

> Turbopack butuh junction/symlink; di drive `H:` (tanpa symlink) build harus
> jalan di drive lain. `npm run build` sudah memakai `--webpack`.

## Analytics

Tanpa skrip pihak ketiga & tanpa cookie: statistik pengunjung dibaca langsung
dari GitHub Traffic API (butuh push access, hanya menyimpan 14 hari terakhir).

```bash
npm run stats:traffic
```

## Pemeliharaan

```bash
npm run verify:links   # cek semua sourceUrl, tulis lib/seed/link-status.json (persisten)
npm run db:stats       # ringkasan dataset
npm run stats:traffic  # statistik pengunjung 14 hari
```

Hasil `verify:links` disimpan ke `lib/seed/link-status.json` dan di-merge lagi
saat `data:export`, jadi status tautan tidak hilang walau database di-reset.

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
