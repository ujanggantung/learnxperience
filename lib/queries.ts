/**
 * Kompatibilitas: banyak halaman lama memanggil fungsi ini dengan `await`.
 * Implementasinya sekarang membaca dataset statis (lib/data-server.ts),
 * jadi tidak ada lagi query database saat runtime.
 */
import type { Opp } from "@/lib/data-types";
import type { ListParams } from "@/lib/filters";
import {
  allCards,
  allItems,
  allTopicsServer,
  closingSoonItems,
  deadlineItems,
  featuredItems,
  getItem,
  itemsByLevel,
  itemsByTopic,
  listItems,
  newestItems,
  relatedItems,
  statsCards,
  topicsFor,
} from "@/lib/data-server";

export interface ListResult<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

export async function listOpportunities(params: ListParams): Promise<ListResult<Opp>> {
  return listItems(params);
}

export async function getOppBySlug(slug: string): Promise<Opp | null> {
  return getItem(slug);
}

export async function getRelated(opp: Opp, limit = 3): Promise<Opp[]> {
  return relatedItems(opp, limit);
}

export async function getFeatured(limit = 6, type?: "lomba" | "beasiswa"): Promise<Opp[]> {
  return featuredItems(limit, type);
}

export async function getClosingSoon(limit = 6): Promise<Opp[]> {
  return closingSoonItems(14, limit);
}

export async function getRecentlyVerified(limit = 6): Promise<Opp[]> {
  return newestItems(limit);
}

export async function getTopics() {
  return allTopicsServer;
}

export async function getStats() {
  return statsCards();
}

export {
  allCards,
  allItems,
  allTopicsServer,
  deadlineItems,
  itemsByLevel,
  itemsByTopic,
  topicsFor,
  getItem,
};
