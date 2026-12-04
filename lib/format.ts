import type { Level } from "@/lib/seed/types";
import { LEVEL_LABEL } from "@/lib/site";

/** Tanggal hari ini (YYYY-MM-DD) di zona Asia/Jakarta. */
export function todayWib(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
}

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];
const MONTHS_FULL_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

/** "2026-12-03" → "3 Des 2026". Null-safe. */
export function formatDateId(iso: string | null | undefined, long = false): string {
  if (!iso) return "—";
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return "—";
  const months = long ? MONTHS_FULL_ID : MONTHS_ID;
  return `${d} ${months[m - 1]} ${y}`;
}

function diffDays(fromIso: string, toIso: string): number {
  const a = Date.parse(`${fromIso}T00:00:00Z`);
  const b = Date.parse(`${toIso}T00:00:00Z`);
  return Math.round((b - a) / 86_400_000);
}

export type DeadlineTone = "open" | "soon" | "today" | "closed" | "waiting" | "info";

export interface DeadlineInfo {
  tone: DeadlineTone;
  label: string;
  days: number | null;
}

/** Potong catatan panjang di batas kata supaya tidak kepotong di tengah. */
function shortNote(note: string, max = 46): string {
  const text = note.trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${space > 12 ? cut.slice(0, space) : cut}…`;
}

/**
 * Item tanpa tanggal pasti TIDAK otomatis berarti "rolling/terbuka".
 * Baca catatan sumbernya: banyak yang siklus tahunannya sudah tutup.
 */
export type NoteKind = "open" | "soon" | "waiting" | "info";

export function classifyNote(note?: string | null): NoteKind {
  if (!note) return "waiting";
  const n = note.toLowerCase();
  if (/tidak ada pendaftaran langsung/.test(n)) return "info";
  if (/sudah dibuka/.test(n)) return "open";
  if (/pendaftaran [^.;]*dibuka;/.test(n)) return "open";
  if (/segera dibuka/.test(n)) return "soon";
  return "waiting";
}

/** True hanya kalau item benar-benar masih bisa didaftari hari ini. */
export function isOpenNow(iso: string | null | undefined, note?: string | null): boolean {
  if (!iso) return classifyNote(note) === "open";
  return iso.slice(0, 10) >= todayWib();
}

export function deadlineInfo(iso: string | null | undefined, note?: string | null): DeadlineInfo {
  if (!iso) {
    const kind = classifyNote(note);
    if (kind === "open") return { tone: "open", label: "Pendaftaran dibuka", days: null };
    if (kind === "soon") return { tone: "soon", label: "Segera dibuka", days: null };
    if (kind === "info") return { tone: "info", label: "Tanpa pendaftaran langsung", days: null };
    return { tone: "waiting", label: "Jadwal belum diumumkan", days: null };
  }
  const days = diffDays(todayWib(), iso.slice(0, 10));
  if (days < 0) return { tone: "closed", label: "Pendaftaran ditutup", days };
  if (days === 0) return { tone: "today", label: "Tutup HARI INI", days };
  if (days === 1) return { tone: "soon", label: "Tutup besok", days };
  if (days <= 14) return { tone: "soon", label: `Sisa ${days} hari`, days };
  return { tone: "open", label: `Tutup ${formatDateId(iso)}`, days };
}

export { shortNote };

/** Tambah/kurangi hari pada tanggal ISO (YYYY-MM-DD). */
export function addDaysIso(iso: string, days: number): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function levelsLabel(levels: readonly string[]): string {
  return levels.map((l) => LEVEL_LABEL[l] ?? l).join(" · ");
}

export function formatIdr(n: number | null | undefined): string {
  if (n == null) return "";
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export function compactIdr(n: number | null | undefined): string {
  if (n == null) return "";
  if (n >= 1_000_000_000) return `Rp${(n / 1_000_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} M`;
  if (n >= 1_000_000) return `Rp${(n / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
  if (n >= 1_000) return `Rp${(n / 1_000).toLocaleString("id-ID", { maximumFractionDigits: 0 })} rb`;
  return formatIdr(n);
}

export function timeAgoId(date: Date | string | null | undefined): string {
  if (!date) return "belum diverifikasi";
  const d = typeof date === "string" ? new Date(date) : date;
  const days = Math.floor((Date.now() - d.getTime()) / 86_400_000);
  if (days <= 0) return "diverifikasi hari ini";
  if (days === 1) return "diverifikasi kemarin";
  if (days < 30) return `diverifikasi ${days} hari lalu`;
  const months = Math.floor(days / 30);
  return `diverifikasi ${months} bulan lalu`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
