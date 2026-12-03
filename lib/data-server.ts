/**
 * Lapisan data SERVER (build-time): dataset lengkap, dipakai saat prerender.
 * Jangan diimpor dari komponen "use client" — file ini menarik items.json penuh.
 */
import itemsJson from "@/lib/generated/items.json";
import topicsJson from "@/lib/generated/topics.json";
import type { Opp, TopicRow } from "@/lib/data-types";
import { filterCards, paginate, statsCards, allCards, todayIso } from "@/lib/cards";
import type { ListParams } from "@/lib/filters";

export const allItems = itemsJson as unknown as Opp[];
export const allTopicsServer = topicsJson as unknown as TopicRow[];

const bySlug = new Map(allItems.map((o) => [o.slug, o]));

export function getItem(slug: string): Opp | null {
  return bySlug.get(slug) ?? null;
}

export function listItems(params: ListParams) {
  // filter memakai kartu (field-nya subset dari item), lalu map balik ke item penuh
  const cards = filterCards(params);
  const page = paginate(cards, params.page ?? 1, params.perPage ?? 24);
  return {
    ...page,
    items: page.items.map((c) => bySlug.get(c.slug)!).filter(Boolean),
  };
}

export function relatedItems(opp: Opp, limit = 3): Opp[] {
  return allItems
    .filter((o) => o.id !== opp.id && o.type === opp.type && o.levels.some((l) => opp.levels.includes(l)))
    .sort((a, b) => (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999"))
    .slice(0, limit);
}

export function featuredItems(limit = 6, type?: "lomba" | "beasiswa"): Opp[] {
  return allItems
    .filter((o) => o.featured && (!type || o.type === type))
    .sort((a, b) => (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999"))
    .slice(0, limit);
}

export function newestItems(limit = 6): Opp[] {
  return [...allItems].sort((a, b) => (b.verifiedAt ?? "").localeCompare(a.verifiedAt ?? "")).slice(0, limit);
}

export function closingSoonItems(days = 14, limit = 6): Opp[] {
  const today = todayIso();
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  const until = d.toISOString().slice(0, 10);
  return allItems
    .filter((o) => o.deadline && o.deadline >= today && o.deadline <= until)
    .sort((a, b) => (a.deadline ?? "").localeCompare(b.deadline ?? ""))
    .slice(0, limit);
}

export function itemsByLevel(level: string, type?: "lomba" | "beasiswa", limit = 0): Opp[] {
  const list = allItems
    .filter((o) => o.levels.includes(level) && (!type || o.type === type))
    .sort((a, b) => {
      const today = todayIso();
      const rank = (x: string | null) => (x === null ? 1 : x >= today ? 0 : 2);
      const ra = rank(a.deadline);
      const rb = rank(b.deadline);
      if (ra !== rb) return ra - rb;
      return (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999");
    });
  return limit ? list.slice(0, limit) : list;
}

export function itemsByTopic(slug: string, limit = 48): Opp[] {
  return allItems.filter((o) => o.topics.includes(slug)).slice(0, limit);
}

export function topicsFor(kind?: "lomba" | "beasiswa"): TopicRow[] {
  return allTopicsServer.filter((t) => !kind || t.kind === "both" || t.kind === kind);
}

export function deadlineItems() {
  const today = todayIso();
  const from = new Date(`${today}T00:00:00Z`);
  from.setUTCDate(from.getUTCDate() - 7);
  const to = new Date(`${today}T00:00:00Z`);
  to.setUTCDate(to.getUTCDate() + 400);
  return allItems
    .filter((o) => o.deadline && o.deadline >= from.toISOString().slice(0, 10) && o.deadline <= to.toISOString().slice(0, 10))
    .sort((a, b) => (a.deadline ?? "").localeCompare(b.deadline ?? ""));
}

export { allCards, statsCards };
