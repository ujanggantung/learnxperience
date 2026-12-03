import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Opp } from "@/lib/data-types";
import { itemsByLevel } from "@/lib/data-server";
import { OpportunityCard } from "@/components/opportunity-card";
import { LEVELS } from "@/lib/site";
import { IconArrowRight } from "@/components/icons";

const VALID = LEVELS.map((l) => l.value) as string[];

const COPY: Record<string, { h1: (label: string) => string; sub: string }> = {
  sd: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Kumpulan kompetisi dan beasiswa yang bisa diikuti siswa sekolah dasar — dari olimpiade sains sampai lomba kreativitas." },
  smp: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Kompetisi akademik dan non-akademik serta beasiswa khusus siswa SMP/MTs, selalu dicek ke sumber resminya." },
  sma: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Olimpiade, lomba karya tulis, beasiswa kuliah, dan banyak lagi untuk siswa SMA/MA." },
  smk: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Lomba kompetensi keahlian, kompetisi vokasi, dan beasiswa lanjutan untuk siswa SMK." },
  d3: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Program diploma dan vokasi: kompetisi skill, hackathon, dan beasiswa lanjutan studi." },
  s1: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Beasiswa dalam & luar negeri serta kompetisi mahasiswa sarjana yang paling relevan." },
  s2: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Beasiswa magister dalam dan luar negeri, plus kompetisi riset dan akademik." },
  s3: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Beasiswa doktoral, program riset, dan pengembangan karier akademik." },
  guru: { h1: (l) => `Lomba & Beasiswa untuk ${l}`, sub: "Beasiswa lanjutan studi, pengabdian, dan kompetisi untuk guru dan dosen." },
  umum: { h1: (l) => `Lomba & Beasiswa ${l}`, sub: "Terbuka untuk siapa saja — pelajar, mahasiswa, sampai profesional." },
};

export function generateStaticParams() {
  return VALID.map((level) => ({ level }));
}

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const { level } = await params;
  if (!VALID.includes(level)) return { title: "Tidak ditemukan" };
  const label = LEVELS.find((l) => l.value === level)!.label;
  return {
    title: `Lomba & Beasiswa ${label} Terbaru`,
    description: `Kumpulan lomba dan beasiswa terbaru untuk ${label} — dalam dan luar negeri, dengan deadline terverifikasi dari sumber resmi.`,
    alternates: { canonical: `/jenjang/${level}` },
  };
}

export default async function JenjangPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!VALID.includes(level)) notFound();
  const meta = LEVELS.find((l) => l.value === level)!;
  const copy = COPY[level];

  const all = itemsByLevel(level);
  const lomba = itemsByLevel(level, "lomba", 8);
  const beasiswa = itemsByLevel(level, "beasiswa", 8);

  return (
    <div className="container-xl py-8 md:py-12">
      <header className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">{meta.group}</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">{copy.h1(meta.label)}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted md:text-[15px]">{copy.sub}</p>
        <p className="mt-3 text-sm text-muted">
          <strong className="font-bold text-[var(--foreground)]">{all.length}</strong> info terverifikasi untuk jenjang ini.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {LEVELS.filter((l) => l.value !== level).map((l) => (
          <Link
            key={l.value}
            href={`/jenjang/${l.value}`}
            className="focus-ring rounded-full border bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold transition hover:border-brand-400 hover:text-brand-600"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <Section title={`Lomba untuk ${meta.label}`} items={lomba} more={`/lomba?level=${level}`} empty="Belum ada lomba untuk jenjang ini." />
      <Section title={`Beasiswa untuk ${meta.label}`} items={beasiswa} more={`/beasiswa?level=${level}`} empty="Belum ada beasiswa untuk jenjang ini." />
    </div>
  );
}

function Section({ title, items, more, empty }: { title: string; items: Opp[]; more: string; empty: string }) {
  return (
    <section className="mt-12">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-lg font-extrabold tracking-tight md:text-xl">{title}</h2>
        {items.length > 0 && (
          <Link href={more} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
            Lihat semua <IconArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      {items.length === 0 ? (
        <p className="surface mt-4 rounded-2xl p-6 text-sm text-muted">{empty}</p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((o) => (
            <OpportunityCard key={o.id} opp={o} compact />
          ))}
        </div>
      )}
    </section>
  );
}
