/**
 * Lapisan data CLIENT-SAFE: hanya memuat kartu ringkas + daftar topik.
 * Dipakai untuk filter/pencarian di browser tanpa server.
 */
import cardsJson from "@/lib/generated/cards.json";
import topicsJson from "@/lib/generated/topics.json";
import type { ListParams } from "@/lib/filters";
import type { Opp, TopicRow } from "@/lib/data-types";
import { isOpenNow } from "@/lib/format";

export const allCards = cardsJson as unknown as Opp[];
export const allTopics = topicsJson as unknown as TopicRow[];

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Filter + sort, semuanya di memori. Aman dipanggil di client. */
export function filterCards(params: ListParams, source: Opp[] = allCards): Opp[] {
  const today = todayIso();
  const until = params.deadlineIn ? addDays(today, params.deadlineIn) : null;
  const q = params.q?.toLowerCase().trim();

  let list = source.filter((o) => {
    if (params.type && o.type !== params.type) return false;
    if (params.level?.length && !o.levels.some((l) => params.level!.includes(l))) return false;
    if (params.scope && o.scope !== params.scope) return false;
    if (params.mode && o.mode !== params.mode) return false;
    if (params.free && !o.isFree) return false;
    if (params.funding && o.fundingType !== params.funding) return false;
    if (params.topics?.length && !o.topics.some((t) => params.topics!.includes(t))) return false;
    if (until) {
      if (o.deadline && (o.deadline < today || o.deadline > until)) return false;
    }
    if (params.openNow && !isOpenNow(o.deadline, o.deadlineNote)) return false;
    if (q) {
      const hay = `${o.title} ${o.summary} ${o.organizerName} ${o.country ?? ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list = [...list].sort((a, b) => {
    if (params.sort === "newest") return (b.verifiedAt ?? "").localeCompare(a.verifiedAt ?? "");
    if (params.sort === "popular") return b.viewCount - a.viewCount;
    // deadline: buka dulu → jadwal belum diumumkan → sudah tutup
    const rank = (d: string | null) => (d === null ? 1 : d >= today ? 0 : 2);
    const ra = rank(a.deadline);
    const rb = rank(b.deadline);
    if (ra !== rb) return ra - rb;
    if (ra === 2) return (b.deadline ?? "").localeCompare(a.deadline ?? "");
    return (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999");
  });

  return list;
}

export function paginate<T>(list: T[], page = 1, perPage = 24) {
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const p = Math.min(Math.max(1, page), totalPages);
  return { items: list.slice((p - 1) * perPage, p * perPage), total, page: p, perPage, totalPages };
}

export function statsCards(source: Opp[] = allCards) {
  return {
    total: source.length,
    lomba: source.filter((o) => o.type === "lomba").length,
    beasiswa: source.filter((o) => o.type === "beasiswa").length,
    open: source.filter((o) => isOpenNow(o.deadline, o.deadlineNote)).length,
  };
}

export function closingSoon(days = 14, limit = 6, source: Opp[] = allCards) {
  const today = todayIso();
  const until = addDays(today, days);
  return source
    .filter((o) => o.deadline && o.deadline >= today && o.deadline <= until)
    .sort((a, b) => (a.deadline ?? "").localeCompare(b.deadline ?? ""))
    .slice(0, limit);
}

