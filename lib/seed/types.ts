// Bentuk data yang dipakai file-file seed (lib/seed/data/*.ts).
// Semua field WAJIB mengikuti aturan di docs/SUMBER.md:
// - deadline hanya diisi kalau TERBACA di halaman resmi; kalau tidak, null + deadlineNote.
// - DILARANG mengarang tanggal, angka, atau URL.
export type OppType = "lomba" | "beasiswa";
export type Level = "sd" | "smp" | "sma" | "smk" | "d3" | "s1" | "s2" | "s3" | "guru" | "umum";
export type Scope = "nasional" | "internasional";
export type Mode = "online" | "offline" | "hybrid";

export interface OppSeed {
  slug: string;                 // kebab-case, unik, tanpa tahun (mis. "osn-matematika")
  type: OppType;
  title: string;
  summary: string;              // <=160 char, bahasa Indonesia
  descriptionMd: string;        // markdown, 2-5 paragraf/daftar pendek
  organizerName: string;
  organizerUrl?: string;
  levels: Level[];
  scope: Scope;
  country: string;              // "Indonesia" atau negara tujuan/tuan rumah
  city?: string;
  mode: Mode;
  topics: string[];             // slug dari lib/seed/topics.ts
  deadline?: string | null;     // "YYYY-MM-DD" | null = belum diumumkan
  deadlineNote?: string;        // wajib diisi bila deadline null atau perkiraan
  opensAt?: string | null;
  eventStart?: string | null;
  eventEnd?: string | null;
  prizeText?: string;           // bebas: "Juara 1: Rp10 juta + tropi"
  prizeAmountIdr?: number | null;
  isFree: boolean;
  feeAmountIdr?: number | null;
  fundingType?: "full" | "partial" | "tuition-only" | null;
  benefitsMd?: string;
  requirementsMd?: string;
  registrationUrl: string;
  sourceUrl: string;            // halaman resmi tempat info diverifikasi
  contactText?: string;
}
