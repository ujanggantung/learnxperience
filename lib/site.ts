export const site = {
  name: "Learn Xperience",
  shortName: "LX",
  tagline: "Semua lomba & beasiswa dalam satu tempat",
  description:
    "Katalog lomba dan beasiswa dalam & luar negeri untuk SD, SMP, SMA/SMK, D3, S1, S2, dan S3. Deadline terverifikasi, filter cepat, gratis dipakai.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ujanggantung.github.io/learnxperience",
  base: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  locale: "id_ID",
  repo: "https://github.com/ujanggantung/learnxperience",
  /** null = belum ada alamat email terverifikasi (jangan tampilkan). */
  email: null as string | null,
} as const;

/** Kanal kontak yang benar-benar hidup: GitHub Issues (gratis, terbuka, bisa dilacak). */
export function contactIssuesUrl(title = "", body = ""): string {
  const sp = new URLSearchParams();
  if (title) sp.set("title", title);
  if (body) sp.set("body", body);
  const q = sp.toString();
  return `${site.repo}/issues/new${q ? `?${q}` : ""}`;
}

export const LEVELS = [
  { value: "sd", label: "SD", group: "Sekolah", blurb: "Lomba & beasiswa untuk siswa sekolah dasar." },
  { value: "smp", label: "SMP", group: "Sekolah", blurb: "Kompetisi dan beasiswa tingkat SMP/MTs." },
  { value: "sma", label: "SMA", group: "Sekolah", blurb: "Olimpiade, lomba, dan beasiswa untuk siswa SMA/MA." },
  { value: "smk", label: "SMK", group: "Sekolah", blurb: "Lomba kompetensi dan beasiswa vokasi tingkat SMK." },
  { value: "d3", label: "D3 / Diploma", group: "Kuliah", blurb: "Program diploma dan vokasi." },
  { value: "s1", label: "S1 / Sarjana", group: "Kuliah", blurb: "Beasiswa dan lomba untuk mahasiswa sarjana." },
  { value: "s2", label: "S2 / Magister", group: "Kuliah", blurb: "Beasiswa magister dalam & luar negeri." },
  { value: "s3", label: "S3 / Doktor", group: "Kuliah", blurb: "Beasiswa doktoral dan program riset." },
  { value: "guru", label: "Guru & Dosen", group: "Profesi", blurb: "Beasiswa dan lomba untuk pendidik." },
  { value: "umum", label: "Umum", group: "Profesi", blurb: "Terbuka untuk siapa saja." },
] as const;

export type LevelValue = (typeof LEVELS)[number]["value"];

export const LEVEL_LABEL: Record<string, string> = Object.fromEntries(
  LEVELS.map((l) => [l.value, l.label]),
);

export const SCOPES = [
  { value: "nasional", label: "Dalam Negeri" },
  { value: "internasional", label: "Luar Negeri" },
] as const;

export const MODES = [
  { value: "online", label: "Online" },
  { value: "offline", label: "Offline" },
  { value: "hybrid", label: "Hybrid" },
] as const;

export const DEADLINE_BUCKETS = [
  { value: "7", label: "≤ 7 hari" },
  { value: "30", label: "≤ 30 hari" },
  { value: "90", label: "≤ 90 hari" },
] as const;

export const SORTS = [
  { value: "deadline", label: "Deadline terdekat" },
  { value: "newest", label: "Terbaru diverifikasi" },
] as const;
