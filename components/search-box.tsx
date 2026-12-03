"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconSearch, IconX } from "@/components/icons";

export function SearchBox({ initial = "" }: { initial?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        router.push(q ? `/cari?q=${encodeURIComponent(q)}` : "/cari");
      }}
      className="mt-5 flex items-center gap-2 rounded-2xl border bg-[var(--surface)] p-1.5 shadow-sm"
      role="search"
    >
      <IconSearch className="ml-2 h-5 w-5 shrink-0 text-muted" />
      <input
        type="search"
        name="q"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoFocus
        placeholder="beasiswa s2 luar negeri, lomba robotik, PKM…"
        className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted/70"
        aria-label="Kata kunci"
      />
      {value && (
        <button type="button" onClick={() => setValue("")} className="focus-ring rounded-lg p-1.5 text-muted" aria-label="Bersihkan">
          <IconX className="h-4 w-4" />
        </button>
      )}
      <button type="submit" className="focus-ring h-10 shrink-0 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700">
        Cari
      </button>
    </form>
  );
}
