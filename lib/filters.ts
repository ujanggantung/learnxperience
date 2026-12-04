import type { Level, OppType, Scope, Mode } from "@/lib/seed/types";

export interface ListParams {
  type?: OppType;
  level?: string[];
  scope?: Scope;
  mode?: Mode;
  topics?: string[];
  free?: boolean;
  funding?: string;
  deadlineIn?: number;
  /** true = hanya yang benar-benar masih bisa didaftari hari ini. */
  openNow?: boolean;
  q?: string;
  sort?: "deadline" | "newest" | "popular";
  page?: number;
  perPage?: number;
}

const VALID_LEVELS = ["sd", "smp", "sma", "smk", "d3", "s1", "s2", "s3", "guru", "umum"];
const VALID_SCOPES = ["nasional", "internasional"];
const VALID_MODES = ["online", "offline", "hybrid"];

function split(value: string | string[] | null | undefined): string[] {
  if (!value) return [];
  const raw = Array.isArray(value) ? value.join(",") : value;
  return raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
}

/** Ubah searchParams mentah jadi ListParams tervalidasi (tidak pernah throw). */
export function parseListParams(sp: Record<string, string | string[] | undefined>): ListParams {
  const levels = split(sp.level).filter((l) => VALID_LEVELS.includes(l)) as Level[];
  const scopeRaw = split(sp.scope)[0];
  const modeRaw = split(sp.mode)[0];
  const deadlineRaw = parseInt(split(sp.deadline)[0] ?? "", 10);
  const page = Math.max(1, parseInt(split(sp.page)[0] ?? "1", 10) || 1);
  const sortRaw = split(sp.sort)[0];

  return {
    level: levels.length ? levels : undefined,
    scope: VALID_SCOPES.includes(scopeRaw) ? (scopeRaw as Scope) : undefined,
    mode: VALID_MODES.includes(modeRaw) ? (modeRaw as Mode) : undefined,
    topics: split(sp.topic).length ? split(sp.topic) : undefined,
    free: split(sp.free)[0] === "1" ? true : undefined,
    funding: split(sp.funding)[0] || undefined,
    deadlineIn: Number.isFinite(deadlineRaw) && deadlineRaw > 0 ? deadlineRaw : undefined,
    openNow: split(sp.buka)[0] === "1" ? true : undefined,
    q: (split(sp.q)[0] ?? "").slice(0, 80) || undefined,
    sort: sortRaw === "newest" || sortRaw === "popular" ? sortRaw : "deadline",
    page,
    perPage: 24,
  };
}

/** Bangun query string dari params (buang yang kosong). */
export function buildQuery(params: Record<string, string | number | boolean | string[] | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === "" || v === false) continue;
    if (Array.isArray(v)) {
      if (v.length) sp.set(k, v.join(","));
    } else if (v === true) {
      sp.set(k, "1");
    } else {
      sp.set(k, String(v));
    }
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}
