"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { allCards, allTopics, filterCards } from "@/lib/cards";
import { OpportunityCard } from "@/components/opportunity-card";
import { IconSearch } from "@/components/icons";

const SUGGESTIONS = ["beasiswa s2", "olimpiade matematika", "lomba desain", "hackathon", "beasiswa luar negeri"];

export default function CariPage() {
  const [q, setQ] = useState("");
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("q") ?? "";
    setQ(fromUrl);
    setInput(fromUrl);
    // ?focus=1 dari shortcut ⌘K — langsung taruh kursor di kolom cari.
    if (params.get("focus") === "1") {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, []);

  const results = useMemo(
    () => (q.trim().length >= 2 ? filterCards({ q, sort: "deadline" }).slice(0, 60) : []),
    [q],
  );

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const term = input.trim();
    setQ(term);
    const url = `${window.location.pathname}${term ? `?q=${encodeURIComponent(term)}` : ""}`;
    window.history.replaceState(null, "", url);
  }

  return (
    <div className="container-xl py-8 md:py-12">
      <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">Cari</h1>
      <p className="mt-1.5 text-sm text-muted">Ketik kata kunci — judul, ringkasan, atau nama penyelenggara.</p>

      <form onSubmit={submit} className="mt-5 flex items-center gap-2 rounded-2xl border bg-[var(--surface)] p-2">
        <IconSearch className="ml-2 h-5 w-5 shrink-0 text-muted" />
        <input
          ref={inputRef}
          type="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Coba: beasiswa S2 luar negeri, olimpiade…"
          className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted/70"
          aria-label="Kata kunci"
        />
        <button type="submit" className="focus-ring h-11 shrink-0 rounded-xl bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-brand-700">
          Cari
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted">Coba:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => {
              setInput(s);
              setQ(s);
              window.history.replaceState(null, "", `${window.location.pathname}?q=${encodeURIComponent(s)}`);
            }}
            className="rounded-full border bg-[var(--surface)] px-3 py-1 text-xs font-medium text-muted transition hover:border-brand-400 hover:text-brand-600"
          >
            {s}
          </button>
        ))}
      </div>

      {q.trim().length < 2 ? (
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {allTopics.slice(0, 8).map((t) => (
            <Link key={t.slug} href={`/topik/${t.slug}`} className="surface card-hover rounded-xl p-4">
              <p className="text-sm font-bold">{t.name}</p>
              <p className="clamp-2 mt-1 text-[11px] text-muted">{t.description}</p>
            </Link>
          ))}
        </div>
      ) : results.length > 0 ? (
        <>
          <p className="mt-8 text-sm text-muted">
            <strong className="font-bold text-[var(--foreground)]">{results.length}</strong> hasil untuk “{q}”
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((o) => (
              <OpportunityCard key={o.id} opp={o} />
            ))}
          </div>
        </>
      ) : (
        <div className="surface mt-10 rounded-2xl p-10 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-900/40">
            <IconSearch className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-base font-bold">Tidak ada hasil untuk “{q}”</h2>
          <p className="mt-1 text-sm text-muted">Coba kata kunci yang lebih umum, atau telusuri per jenjang.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link href="/lomba" className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-brand-400">Semua lomba</Link>
            <Link href="/beasiswa" className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-brand-400">Semua beasiswa</Link>
          </div>
        </div>
      )}
    </div>
  );
}
