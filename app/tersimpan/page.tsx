"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readSaved, type SavedItem } from "@/components/save-button";
import { deadlineInfo } from "@/lib/format";
import { site } from "@/lib/site";
import { IconBookmark, IconCalendar, IconTrash } from "@/components/icons";

export default function TersimpanPage() {
  const [items, setItems] = useState<SavedItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setItems(readSaved());
    const onChange = () => setItems(readSaved());
    window.addEventListener("lx:saved-changed", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("lx:saved-changed", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  function remove(id: string) {
    const next = readSaved().filter((s) => s.id !== id);
    localStorage.setItem("learnxperience:saved", JSON.stringify(next));
    window.dispatchEvent(new Event("lx:saved-changed"));
    setItems(next);
  }

  function clearAll() {
    localStorage.setItem("learnxperience:saved", "[]");
    window.dispatchEvent(new Event("lx:saved-changed"));
    setItems([]);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "learnxperience-tersimpan.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const soon = items.filter((i) => {
    const d = deadlineInfo(i.deadline, i.deadlineNote);
    return d.tone === "soon" || d.tone === "today";
  });
  const rest = items.filter((i) => !soon.includes(i));

  return (
    <div className="container-xl py-8 md:py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight md:text-3xl">
            <IconBookmark className="h-6 w-6 text-brand-600" /> Tersimpan
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Disimpan di browser ini (tanpa akun). {mounted ? `${items.length} item.` : ""}
          </p>
        </div>
        {mounted && items.length > 0 && (
          <div className="flex gap-2">
            <button onClick={exportJson} className="h-9 rounded-lg border px-3 text-xs font-semibold hover:border-brand-400">
              Export JSON
            </button>
            <button onClick={clearAll} className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold text-rose-600 hover:border-rose-400">
              <IconTrash className="h-3.5 w-3.5" /> Hapus semua
            </button>
          </div>
        )}
      </header>

      {mounted && items.length === 0 && (
        <div className="surface mt-8 rounded-2xl p-10 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-900/40">
            <IconBookmark className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-base font-bold">Belum ada yang disimpan</h2>
          <p className="mt-1 text-sm text-muted">Klik ikon simpan di kartu atau halaman detail untuk menandai.</p>
          <div className="mt-4 flex justify-center gap-2">
            <Link href="/lomba" className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-brand-400">Jelajahi lomba</Link>
            <Link href="/beasiswa" className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-brand-400">Jelajahi beasiswa</Link>
          </div>
        </div>
      )}

      {soon.length > 0 && <Group title="Tutup sebentar lagi" items={soon} onRemove={remove} />}
      {rest.length > 0 && <Group title="Semua tersimpan" items={rest} onRemove={remove} />}

      {items.length > 0 && (
        <div className="mt-8 rounded-2xl border bg-[var(--surface-2)] p-4 text-sm text-muted">
          <IconCalendar className="mr-1.5 inline h-4 w-4" />
          Mau pengingat otomatis? Unduh{" "}
          <a href={`${site.base}/ics/semua.ics`} className="font-semibold text-brand-600 hover:underline">semua deadline (.ics)</a>{" "}
          lalu impor ke Google Calendar.
        </div>
      )}
    </div>
  );
}

function Group({ title, items, onRemove }: { title: string; items: SavedItem[]; onRemove: (id: string) => void }) {
  return (
    <section className="mt-8">
      <h2 className="text-sm font-bold">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((it) => {
          const dl = deadlineInfo(it.deadline, it.deadlineNote);
          return (
            <li key={it.id} className="surface flex items-center gap-3 rounded-xl p-3">
              <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold uppercase ${
                it.type === "lomba"
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                  : "bg-mint-50 text-mint-700 dark:bg-mint-950/50 dark:text-mint-300"
              }`}>
                {it.type}
              </span>
              <Link href={`/${it.type}/${it.slug}`} className="min-w-0 flex-1 text-sm font-semibold hover:text-brand-600">
                <span className="clamp-2">{it.title}</span>
              </Link>
              <span className="hidden shrink-0 text-[11px] font-medium text-muted sm:block">{dl.label}</span>
              <button onClick={() => onRemove(it.id)} className="focus-ring shrink-0 rounded-lg p-2 text-muted hover:text-rose-600" aria-label={`Hapus ${it.title}`}>
                <IconTrash className="h-4 w-4" />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
