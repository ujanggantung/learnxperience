"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Opp, TopicRow } from "@/lib/data-types";
import { filterCards, paginate } from "@/lib/cards";
import { parseListParams, type ListParams } from "@/lib/filters";
import { FilterPanel, type FilterState } from "@/components/filter-panel";
import { SortSelect } from "@/components/sort-select";
import { OpportunityCard } from "@/components/opportunity-card";
import { IconSearch } from "@/components/icons";

const COPY = {
  lomba: {
    h1: "Lomba Terbaru untuk Pelajar & Mahasiswa",
    sub: "Olimpiade, karya tulis, desain, robotik, sampai hackathon — dari penyelenggara resmi, dengan deadline yang terverifikasi.",
  },
  beasiswa: {
    h1: "Beasiswa Dalam & Luar Negeri",
    sub: "Dari BPI, LPDP, sampai Chevening dan DAAD. Syarat, benefit, dan tanggal pendaftaran — semua di satu halaman.",
  },
} as const;

const PER_PAGE = 24;

function paramsToState(p: ListParams): FilterState {
  return {
    level: p.level ?? [],
    scope: p.scope,
    mode: p.mode,
    topics: p.topics ?? [],
    free: p.free ?? false,
    funding: p.funding,
    deadlineIn: p.deadlineIn,
    openNow: p.openNow,
    q: p.q,
    sort: p.sort ?? "deadline",
  };
}

export function stateToQuery(state: FilterState, page: number): string {
  const sp = new URLSearchParams();
  if (state.level.length) sp.set("level", state.level.join(","));
  if (state.scope) sp.set("scope", state.scope);
  if (state.mode) sp.set("mode", state.mode);
  if (state.topics.length) sp.set("topic", state.topics.join(","));
  if (state.free) sp.set("free", "1");
  if (state.funding) sp.set("funding", state.funding);
  if (state.deadlineIn) sp.set("deadline", String(state.deadlineIn));
  if (state.openNow) sp.set("buka", "1");
  if (state.q) sp.set("q", state.q);
  if (state.sort && state.sort !== "deadline") sp.set("sort", state.sort);
  if (page > 1) sp.set("page", String(page));
  return sp.toString();
}

export function ListingView({
  type,
  cards,
  topics,
}: {
  type: "lomba" | "beasiswa";
  cards: Opp[];
  topics: TopicRow[];
}) {
  const pool = useMemo(() => cards.filter((c) => c.type === type), [cards, type]);
  const [state, setState] = useState<FilterState>({
    level: [],
    topics: [],
    free: false,
    sort: "deadline",
  });
  const [page, setPage] = useState(1);
  const [ready, setReady] = useState(false);

  // Filter dibaca dari URL setelah mount — halaman statis, filter jalan di browser.
  useEffect(() => {
    const fromUrl = parseListParams(Object.fromEntries(new URLSearchParams(window.location.search)));
    setState(paramsToState(fromUrl));
    setPage(fromUrl.page ?? 1);
    setReady(true);
  }, []);

  // Back/forward browser tetap konsisten dengan filter.
  useEffect(() => {
    function onPop() {
      const fromUrl = parseListParams(Object.fromEntries(new URLSearchParams(window.location.search)));
      setState(paramsToState(fromUrl));
      setPage(fromUrl.page ?? 1);
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const applyFilters = useCallback((next: FilterState) => {
    setState(next);
    setPage(1);
    const qs = stateToQuery(next, 1);
    window.history.pushState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goPage = useCallback(
    (p: number) => {
      setPage(p);
      const qs = stateToQuery(state, p);
      window.history.pushState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [state],
  );

  const result = useMemo(() => {
    const params: ListParams = {
      type,
      level: state.level,
      scope: state.scope as ListParams["scope"],
      mode: state.mode as ListParams["mode"],
      topics: state.topics,
      free: state.free,
      funding: state.funding,
      deadlineIn: state.deadlineIn,
      openNow: state.openNow,
      q: state.q,
      sort: state.sort as ListParams["sort"],
      page,
      perPage: PER_PAGE,
    };
    return paginate(filterCards(params, pool), page, PER_PAGE);
  }, [type, state, page, pool]);

  const copy = COPY[type];

  return (
    <div className="container-xl py-8 md:py-12">
      <header className="max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">{copy.h1}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted md:text-[15px]">{copy.sub}</p>
      </header>

      <div className="mt-6 flex flex-col gap-5 md:flex-row md:gap-8">
        <FilterPanel
          type={type}
          current={state}
          topics={topics.map((t) => ({ slug: t.slug, name: t.name, kind: t.kind }))}
          total={result.total}
          onChange={applyFilters}
        />

        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite">
              <strong className="font-bold text-[var(--foreground)]">{result.total}</strong> hasil ditemukan
              {state.q ? <span> untuk “{state.q}”</span> : null}
            </p>
            <SortSelect
              current={(state.sort as string) ?? "deadline"}
              onChange={(sort) => applyFilters({ ...state, sort })}
            />
          </div>

          {!ready ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="surface h-52 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : result.items.length === 0 ? (
            <div className="surface mt-8 rounded-2xl p-10 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-900/40">
                <IconSearch className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-base font-bold">Belum ada yang cocok</h2>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
                Coba longgarkan filter, atau telusuri lewat halaman berikut:
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => applyFilters({ level: [], topics: [], free: false, openNow: undefined, sort: "deadline" })}
                  className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-brand-400 hover:text-brand-600"
                >
                  Reset filter
                </button>
                <Link href="/kalender" className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-brand-400 hover:text-brand-600">
                  Kalender deadline
                </Link>
                <Link href="/cari" className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-brand-400 hover:text-brand-600">
                  Cari kata kunci
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((o) => (
                <OpportunityCard key={o.id} opp={o} />
              ))}
            </div>
          )}

          {ready && result.totalPages > 1 && (
            <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Navigasi halaman">
              {result.page > 1 && (
                <button onClick={() => goPage(result.page - 1)} className="focus-ring rounded-lg border px-3 py-2 text-sm font-medium hover:border-brand-400">
                  ← Sebelumnya
                </button>
              )}
              {Array.from({ length: Math.min(7, result.totalPages) }, (_, i) => {
                const start = Math.max(1, Math.min(result.page - 3, result.totalPages - 6));
                const p = start + i;
                if (p > result.totalPages) return null;
                return (
                  <button
                    key={p}
                    onClick={() => goPage(p)}
                    aria-current={p === result.page ? "page" : undefined}
                    className={`focus-ring rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                      p === result.page ? "bg-brand-600 text-white" : "border hover:border-brand-400 hover:text-brand-600"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
              {result.page < result.totalPages && (
                <button onClick={() => goPage(result.page + 1)} className="focus-ring rounded-lg border px-3 py-2 text-sm font-medium hover:border-brand-400">
                  Berikutnya →
                </button>
              )}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
