"use client";

import { useEffect, useMemo, useState } from "react";
import { LEVELS, MODES, SCOPES, DEADLINE_BUCKETS } from "@/lib/site";
import { IconFilter, IconX } from "@/components/icons";

export interface TopicOption {
  slug: string;
  name: string;
  kind: string;
}

export interface FilterState {
  level: string[];
  scope?: string;
  mode?: string;
  topics: string[];
  free: boolean;
  funding?: string;
  deadlineIn?: number;
  openNow?: boolean;
  q?: string;
  sort?: string;
}

interface Props {
  type: "lomba" | "beasiswa";
  current: FilterState;
  topics: TopicOption[];
  total?: number;
  onChange: (next: FilterState) => void;
}

export function FilterPanel({ type, current, topics, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(current);

  useEffect(() => {
    setDraft(current);
  }, [current]);

  const activeCount =
    current.level.length +
    (current.scope ? 1 : 0) +
    (current.mode ? 1 : 0) +
    current.topics.length +
    (current.free ? 1 : 0) +
    (current.funding ? 1 : 0) +
    (current.deadlineIn ? 1 : 0) +
    (current.openNow ? 1 : 0);

  function apply(next: FilterState) {
    setDraft(next);
    setOpen(false);
    onChange(next);
  }

  function toggleLevel(value: string) {
    setDraft((d) => ({
      ...d,
      level: d.level.includes(value) ? d.level.filter((l) => l !== value) : [...d.level, value],
    }));
  }

  function toggleTopic(slug: string) {
    setDraft((d) => ({
      ...d,
      topics: d.topics.includes(slug) ? d.topics.filter((t) => t !== slug) : [...d.topics, slug],
    }));
  }

  function reset() {
    apply({ level: [], topics: [], free: false, q: draft.q, sort: draft.sort });
  }

  const relevantTopics = useMemo(
    () => topics.filter((t) => t.kind === "both" || t.kind === type),
    [topics, type],
  );

  const chips: { label: string; clear: () => void }[] = [
    ...current.level.map((l) => ({
      label: LEVELS.find((x) => x.value === l)?.label ?? l,
      clear: () => apply({ ...current, level: current.level.filter((x) => x !== l) }),
    })),
    ...(current.scope
      ? [{ label: SCOPES.find((s) => s.value === current.scope)?.label ?? current.scope, clear: () => apply({ ...current, scope: undefined }) }]
      : []),
    ...(current.mode
      ? [{ label: MODES.find((m) => m.value === current.mode)?.label ?? current.mode, clear: () => apply({ ...current, mode: undefined }) }]
      : []),
    ...(current.free ? [{ label: "Gratis", clear: () => apply({ ...current, free: false }) }] : []),
    ...(current.funding
      ? [{ label: current.funding === "full" ? "Full funding" : "Partial funding", clear: () => apply({ ...current, funding: undefined }) }]
      : []),
    ...(current.deadlineIn ? [{ label: `≤ ${current.deadlineIn} hari`, clear: () => apply({ ...current, deadlineIn: undefined }) }] : []),
    ...(current.openNow ? [{ label: "Masih dibuka", clear: () => apply({ ...current, openNow: undefined }) }] : []),
    ...current.topics.map((t) => ({
      label: topics.find((x) => x.slug === t)?.name ?? t,
      clear: () => apply({ ...current, topics: current.topics.filter((x) => x !== t) }),
    })),
  ];

  const body = (
    <div className="space-y-6">
      <Group title="Jenjang">
        <div className="flex flex-wrap gap-1.5">
          {LEVELS.map((l) => {
            const on = draft.level.includes(l.value);
            return (
              <button
                key={l.value}
                type="button"
                onClick={() => toggleLevel(l.value)}
                aria-pressed={on}
                className={`focus-ring rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  on ? "border-brand-500 bg-brand-600 text-white" : "bg-[var(--surface)] hover:border-brand-300"
                }`}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title={type === "beasiswa" ? "Tujuan" : "Wilayah"}>
        <div className="grid gap-1.5">
          {SCOPES.map((s) => (
            <Radio
              key={s.value}
              checked={draft.scope === s.value}
              onChange={() => apply({ ...draft, scope: draft.scope === s.value ? undefined : s.value })}
              label={s.label}
            />
          ))}
        </div>
      </Group>

      <Group title="Pelaksanaan">
        <div className="grid gap-1.5">
          {MODES.map((m) => (
            <Radio
              key={m.value}
              checked={draft.mode === m.value}
              onChange={() => apply({ ...draft, mode: draft.mode === m.value ? undefined : m.value })}
              label={m.label}
            />
          ))}
        </div>
      </Group>

      <Group title="Biaya & benefit">
        <div className="grid gap-1.5">
          <Check checked={draft.free} onChange={() => apply({ ...draft, free: !draft.free })} label="Gratis (tanpa biaya pendaftaran)" />
          {type === "beasiswa" && (
            <>
              <Check
                checked={draft.funding === "full"}
                onChange={() => apply({ ...draft, funding: draft.funding === "full" ? undefined : "full" })}
                label="Full funding / beasiswa penuh"
              />
              <Check
                checked={draft.funding === "partial"}
                onChange={() => apply({ ...draft, funding: draft.funding === "partial" ? undefined : "partial" })}
                label="Partial funding"
              />
            </>
          )}
        </div>
      </Group>

      <Group title="Sisa waktu">
        <div className="mb-2">
          <Check
            checked={Boolean(draft.openNow)}
            onChange={() => apply({ ...draft, openNow: draft.openNow ? undefined : true })}
            label="Hanya yang masih bisa didaftari"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DEADLINE_BUCKETS.map((b) => {
            const num = Number(b.value);
            const on = draft.deadlineIn === num;
            return (
              <button
                key={b.value}
                type="button"
                onClick={() => apply({ ...draft, deadlineIn: on ? undefined : num })}
                aria-pressed={on}
                className={`focus-ring rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  on ? "border-brand-500 bg-brand-600 text-white" : "bg-[var(--surface)] hover:border-brand-300"
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Bidang">
        <div className="flex flex-wrap gap-1.5">
          {relevantTopics.map((t) => {
            const on = draft.topics.includes(t.slug);
            return (
              <button
                key={t.slug}
                type="button"
                onClick={() => toggleTopic(t.slug)}
                aria-pressed={on}
                className={`focus-ring rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                  on
                    ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                    : "bg-[var(--surface)] text-muted hover:border-brand-300"
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </Group>

      <div className="flex items-center gap-2 border-t pt-4">
        <button
          type="button"
          onClick={() => apply(draft)}
          className="focus-ring h-10 flex-1 rounded-xl bg-brand-600 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Terapkan filter
        </button>
        <button
          type="button"
          onClick={reset}
          className="focus-ring h-10 rounded-xl border px-3 text-sm font-medium text-muted transition hover:text-[var(--foreground)]"
        >
          Reset
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 md:block">
        <div className="surface sticky top-20 rounded-2xl p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <IconFilter className="h-4 w-4" /> Filter
            </h2>
            {activeCount > 0 && (
              <button onClick={reset} className="text-[11px] font-semibold text-brand-600 hover:underline">
                Hapus semua ({activeCount})
              </button>
            )}
          </div>
          {body}
        </div>
      </aside>

      {/* Mobile trigger + sheet */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="focus-ring flex h-10 w-full items-center justify-between rounded-xl border bg-[var(--surface)] px-3 text-sm font-semibold"
        >
          <span className="flex items-center gap-2">
            <IconFilter className="h-4 w-4" /> Filter
            {activeCount > 0 && (
              <span className="rounded-full bg-brand-600 px-1.5 py-0.5 text-[10px] font-bold text-white">{activeCount}</span>
            )}
          </span>
          <span className="text-xs font-normal text-muted underline underline-offset-2">Ubah</span>
        </button>

        {open && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/40 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Filter">
            <button className="flex-1" aria-label="Tutup filter" onClick={() => setOpen(false)} />
            <div className="max-h-[86vh] overflow-y-auto rounded-t-3xl bg-[var(--background)] p-5 pb-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold">Filter</h2>
                <button onClick={() => setOpen(false)} className="focus-ring rounded-lg p-2" aria-label="Tutup">
                  <IconX className="h-5 w-5" />
                </button>
              </div>
              {body}
            </div>
          </div>
        )}
      </div>

      {chips.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 md:hidden">
          {chips.map((c, i) => (
            <button
              key={`${c.label}-${i}`}
              onClick={c.clear}
              className="inline-flex items-center gap-1 rounded-full border border-brand-300 bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
            >
              {c.label} <IconX className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">{title}</h3>
      {children}
    </div>
  );
}

function Radio({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[13px]">
      <input type="radio" checked={checked} onChange={onChange} className="h-4 w-4 accent-[var(--brand)]" />
      <span>{label}</span>
    </label>
  );
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[13px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded accent-[var(--brand)]" />
      <span>{label}</span>
    </label>
  );
}
