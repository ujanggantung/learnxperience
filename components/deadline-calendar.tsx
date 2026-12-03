"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons";
import { LEVEL_LABEL } from "@/lib/site";

export interface CalItem {
  id: string | number;
  slug: string;
  type: string;
  title: string;
  deadline: string;
  levels: string[];
}

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

function ymd(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export function DeadlineCalendar({ items, initialYear, initialMonth }: { items: CalItem[]; initialYear: number; initialMonth: number }) {
  const [ym, setYm] = useState({ y: initialYear, m: initialMonth });
  const [selected, setSelected] = useState<string | null>(null);

  const byDate = useMemo(() => {
    const map = new Map<string, CalItem[]>();
    for (const it of items) {
      const arr = map.get(it.deadline) ?? [];
      arr.push(it);
      map.set(it.deadline, arr);
    }
    return map;
  }, [items]);

  const first = new Date(Date.UTC(ym.y, ym.m, 1));
  const startOffset = (first.getUTCDay() + 6) % 7; // Senin = 0
  const daysInMonth = new Date(Date.UTC(ym.y, ym.m + 1, 0)).getUTCDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const monthItems = items
    .filter((i) => i.deadline.startsWith(`${ym.y}-${String(ym.m + 1).padStart(2, "0")}`))
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  function move(delta: number) {
    setYm(({ y, m }) => {
      const next = new Date(Date.UTC(y, m + delta, 1));
      return { y: next.getUTCFullYear(), m: next.getUTCMonth() };
    });
    setSelected(null);
  }

  const list = selected ? byDate.get(selected) ?? [] : monthItems;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="surface rounded-2xl p-4 md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={() => move(-1)} className="focus-ring rounded-lg border px-3 py-1.5 text-sm hover:border-brand-400" aria-label="Bulan sebelumnya">←</button>
          <h2 className="text-base font-extrabold tracking-tight">{MONTHS[ym.m]} {ym.y}</h2>
          <button onClick={() => move(1)} className="focus-ring rounded-lg border px-3 py-1.5 text-sm hover:border-brand-400" aria-label="Bulan berikutnya">→</button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {DAYS.map((d) => (
            <div key={d} className="pb-1 text-[10px] font-bold uppercase text-muted">{d}</div>
          ))}
          {cells.map((day, i) => {
            if (day === null) return <div key={`e-${i}`} />;
            const key = ymd(ym.y, ym.m, day);
            const dayItems = byDate.get(key) ?? [];
            const isToday = key === new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
            const active = selected === key;
            return (
              <button
                key={key}
                onClick={() => setSelected(active ? null : key)}
                className={`focus-ring relative flex aspect-square flex-col items-center justify-center rounded-lg border text-sm transition ${
                  active
                    ? "border-brand-500 bg-brand-600 text-white"
                    : dayItems.length
                      ? "border-brand-200 bg-brand-50/70 hover:border-brand-400 dark:border-brand-800 dark:bg-brand-900/20"
                      : "border-transparent hover:border-[var(--border)]"
                } ${isToday ? "ring-2 ring-brand-400 ring-offset-1 ring-offset-[var(--background)]" : ""}`}
                aria-label={`${day} ${MONTHS[ym.m]} ${ym.y}${dayItems.length ? `, ${dayItems.length} deadline` : ""}`}
              >
                <span className={isToday ? "font-extrabold" : "font-medium"}>{day}</span>
                {dayItems.length > 0 && (
                  <span className="mt-0.5 flex gap-0.5">
                    {dayItems.slice(0, 3).map((it) => (
                      <span
                        key={it.id}
                        className={`h-1 w-1 rounded-full ${it.type === "lomba" ? "bg-brand-600" : "bg-mint-600"} ${active ? "bg-white" : ""}`}
                      />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-4 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-600" /> Lomba</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-mint-600" /> Beasiswa</span>
          <span className="ml-auto">{items.length} deadline terjadwal</span>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-bold">
          {selected ? `Deadline ${selected}` : `Deadline ${MONTHS[ym.m]}`}
        </h2>
        <div className="mt-3 space-y-2">
          {list.length === 0 && (
            <p className="surface rounded-xl p-4 text-sm text-muted">Tidak ada deadline di periode ini.</p>
          )}
          {list.map((it) => (
            <Link
              key={it.id}
              href={`/${it.type}/${it.slug}`}
              className="surface card-hover block rounded-xl p-3"
            >
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-muted">
                <span className={it.type === "lomba" ? "text-brand-600" : "text-mint-600"}>
                  {it.type === "lomba" ? "Lomba" : "Beasiswa"}
                </span>
                <span>·</span>
                <span>{it.levels.map((l) => LEVEL_LABEL[l] ?? l).slice(0, 2).join(", ")}</span>
                <span className="ml-auto font-mono text-[10px] font-semibold">{it.deadline.slice(8, 10)}/{it.deadline.slice(5, 7)}</span>
              </div>
              <p className="clamp-2 mt-1 text-[13px] font-semibold leading-snug">{it.title}</p>
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-600">
                Lihat detail <IconArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
