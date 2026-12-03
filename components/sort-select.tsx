"use client";

import { SORTS } from "@/lib/site";

export function SortSelect({
  current,
  onChange,
}: {
  current: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-xs">
      <span className="hidden text-muted sm:inline">Urutkan</span>
      <select
        value={current}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-lg border bg-[var(--surface)] px-2 text-xs font-semibold"
        aria-label="Urutkan hasil"
      >
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}
