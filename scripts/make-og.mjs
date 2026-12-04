/**
 * Bikin kartu Open Graph 1200×630 (og.png) tanpa dependensi desain eksternal.
 * Jalankan: node scripts/make-og.mjs
 */
import sharp from "sharp";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const W = 1200;
const H = 630;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#151a2e"/>
      <stop offset="0.55" stop-color="#1b2140"/>
      <stop offset="1" stop-color="#0f1324"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6366f1"/>
      <stop offset="1" stop-color="#4338ca"/>
    </linearGradient>
    <linearGradient id="mint" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#34d399"/>
      <stop offset="1" stop-color="#10b981"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.18" cy="0.12" r="0.7">
      <stop offset="0" stop-color="#4f46e5" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#4f46e5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.92" cy="0.95" r="0.55">
      <stop offset="0" stop-color="#10b981" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#10b981" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#glow2)"/>

  <!-- grid halus -->
  <g stroke="#ffffff" stroke-opacity="0.045" stroke-width="1">
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 120}" y1="0" x2="${i * 120}" y2="${H}"/>`).join("")}
    ${Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="${i * 120}" x2="${W}" y2="${i * 120}"/>`).join("")}
  </g>

  <!-- badge LX -->
  <g transform="translate(80,84)">
    <rect width="76" height="76" rx="22" fill="url(#brand)"/>
    <text x="38" y="49" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="28" font-weight="800"
          fill="#ffffff" text-anchor="middle" letter-spacing="0.5">LX</text>
  </g>

  <!-- wordmark -->
  <text x="178" y="136" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="38" font-weight="800"
        fill="#ffffff" letter-spacing="-0.8">Learn<tspan fill="#818cf8">Xperience</tspan></text>

  <!-- headline -->
  <text x="80" y="292" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="66" font-weight="800"
        fill="#ffffff" letter-spacing="-2.2">Semua lomba &amp; beasiswa</text>
  <text x="80" y="372" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="66" font-weight="800"
        fill="url(#mint)" letter-spacing="-2.2">dalam satu tempat.</text>

  <!-- subline -->
  <text x="80" y="440" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="27" font-weight="500"
        fill="#aab2cf">SD sampai S3 · dalam &amp; luar negeri · tanpa akun</text>

  <!-- pill -->
  <g transform="translate(80,486)">
    <rect width="452" height="58" rx="29" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.16"/>
    <circle cx="30" cy="29" r="7" fill="#34d399"/>
    <text x="50" y="38" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="23" font-weight="600"
          fill="#e8ebf7">Setiap info dicek ke sumber resmi</text>
  </g>

  <!-- domain kanan bawah -->
  <text x="${W - 80}" y="${H - 62}" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="24" font-weight="700"
        fill="#8f98b8" text-anchor="end">ujanggantung.github.io/learnxperience</text>

  <!-- garis aksen -->
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="url(#brand)"/>
</svg>`;

const out = resolve(process.cwd(), "public/og.png");
mkdirSync(dirname(out), { recursive: true });

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
const meta = await sharp(out).metadata();
console.log(`✓ ${out} — ${meta.width}×${meta.height}, ${(meta.size / 1024).toFixed(1)} KB`);
