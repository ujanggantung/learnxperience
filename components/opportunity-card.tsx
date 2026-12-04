import Link from "next/link";
import type { Opp } from "@/lib/data-types";
import { deadlineInfo, levelsLabel, timeAgoId } from "@/lib/format";
import { IconArrowRight, IconCap, IconGlobe, IconTrophy } from "@/components/icons";

const toneStyles: Record<string, string> = {
  open: "bg-mint-50 text-mint-700 dark:bg-mint-950/40 dark:text-mint-300",
  soon: "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
  today: "bg-rose-600 text-white",
  closed: "bg-[var(--surface-2)] text-muted line-through",
  waiting: "bg-[var(--surface-2)] text-muted",
  info: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
};

export function OpportunityCard({ opp, compact = false }: { opp: Opp; compact?: boolean }) {
  const dl = deadlineInfo(opp.deadline, opp.deadlineNote);
  const href = `/${opp.type}/${opp.slug}`;
  const isLomba = opp.type === "lomba";

  return (
    <article className="surface card-hover group relative flex flex-col rounded-2xl p-4">
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${
            isLomba
              ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
              : "bg-mint-50 text-mint-700 dark:bg-mint-950/50 dark:text-mint-300"
          }`}
        >
          {isLomba ? <IconTrophy className="h-3.5 w-3.5" /> : <IconCap className="h-3.5 w-3.5" />}
          {isLomba ? "Lomba" : "Beasiswa"}
        </span>
        {opp.scope === "internasional" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-2 py-1 text-[11px] font-semibold text-muted">
            <IconGlobe className="h-3.5 w-3.5" /> {opp.country}
          </span>
        )}
        {opp.featured && (
          <span className="ml-auto rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
            Pilihan
          </span>
        )}
      </div>

      <h3 className="text-[15px] font-bold leading-snug tracking-tight">
        <Link href={href} className="focus-ring rounded after:absolute after:inset-0 after:content-['']">
          <span className="clamp-2">{opp.title}</span>
        </Link>
      </h3>

      {!compact && <p className="clamp-2 mt-1.5 text-[13px] leading-relaxed text-muted">{opp.summary}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px]">
        <span className="rounded-md border px-1.5 py-0.5 font-semibold">{levelsLabel(opp.levels)}</span>
        {opp.isFree && <span className="rounded-md bg-mint-50 px-1.5 py-0.5 font-semibold text-mint-700 dark:bg-mint-950/50 dark:text-mint-300">Gratis</span>}
        {opp.fundingType === "full" && (
          <span className="rounded-md bg-brand-50 px-1.5 py-0.5 font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">Full funding</span>
        )}
      </div>

      <div className="mt-auto flex items-end justify-between gap-2 pt-4">
        <div>
          <span className={`inline-flex items-center rounded-lg px-2 py-1 text-[11px] font-bold ${toneStyles[dl.tone]}`}>
            {dl.label}
          </span>
          <p className="mt-1.5 text-[11px] text-muted">{timeAgoId(opp.verifiedAt)}</p>
        </div>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border text-muted transition group-hover:border-brand-400 group-hover:text-brand-600">
          <IconArrowRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}
