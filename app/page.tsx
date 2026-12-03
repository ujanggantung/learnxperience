import Link from "next/link";
import type { Metadata } from "next";
import { getClosingSoon, getFeatured, getStats, getTopics, listOpportunities } from "@/lib/queries";
import { OpportunityCard } from "@/components/opportunity-card";
import { LEVELS, site } from "@/lib/site";
import {
  IconArrowRight, IconCalendar, IconCap, IconCheck, IconClock, IconSearch, IconTrophy,
} from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `${site.name} — Info Lomba & Beasiswa Terbaru`,
  description: site.description,
  alternates: { canonical: "/" },
};

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-extrabold tracking-tight">{value}</div>
      <div className="text-xs font-medium text-muted">{label}</div>
    </div>
  );
}

export default async function HomePage() {
  const [stats, closing, featuredBeasiswa, featuredLomba, topics, latest] = await Promise.all([
    getStats(),
    getClosingSoon(6),
    getFeatured(4, "beasiswa"),
    getFeatured(4, "lomba"),
    getTopics(),
    listOpportunities({ sort: "newest", perPage: 6 }),
  ]);

  const topicLomba = topics.filter((t) => t.kind !== "beasiswa").slice(0, 10);
  const topicBeasiswa = topics.filter((t) => t.kind !== "lomba").slice(0, 6);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-90 dark:opacity-60"
          style={{
            background:
              "radial-gradient(60rem 30rem at 50% -10%, color-mix(in srgb, var(--brand) 16%, transparent), transparent 70%), radial-gradient(30rem 20rem at 85% 10%, rgba(16,185,129,.12), transparent 70%)",
          }}
        />
        <div className="container-xl py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-muted">
              <IconCheck className="h-3.5 w-3.5 text-mint-600" />
              Setiap info dicek ke sumber resmi · {stats.open} masih buka
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Semua <span className="text-brand-600">lomba</span> &{" "}
              <span className="text-mint-600">beasiswa</span>
              <br className="hidden sm:block" /> dalam satu tempat.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">
              Dari SD sampai S3, dalam dan luar negeri. Filter per jenjang, lihat deadline yang
              jelas, dan langsung menuju halaman pendaftaran resmi.
            </p>

            <form action="/cari" className="mx-auto mt-7 flex max-w-xl items-center gap-2 rounded-2xl border bg-[var(--surface)] p-2 shadow-lg shadow-brand-600/5">
              <IconSearch className="ml-2 h-5 w-5 shrink-0 text-muted" />
              <input
                type="search"
                name="q"
                placeholder="Coba: beasiswa S2 luar negeri, olimpiade matematika…"
                className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted/70"
                aria-label="Kata kunci pencarian"
              />
              <button
                type="submit"
                className="focus-ring h-11 shrink-0 rounded-xl bg-brand-600 px-5 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Cari
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-muted">Jenjang:</span>
              {LEVELS.map((l) => (
                <Link
                  key={l.value}
                  href={`/jenjang/${l.value}`}
                  className="focus-ring rounded-full border bg-[var(--surface)] px-3 py-1 text-xs font-semibold transition hover:border-brand-400 hover:text-brand-600"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-6 rounded-2xl border bg-[var(--surface)]/80 px-6 py-5 backdrop-blur">
            <Stat value={stats.total} label="Info terverifikasi" />
            <Stat value={stats.lomba} label="Lomba aktif" />
            <Stat value={stats.beasiswa} label="Beasiswa aktif" />
          </div>
        </div>
      </section>

      {/* ── SEGERA TUTUP ─────────────────────────────────────── */}
      {closing.length > 0 && (
        <section className="container-xl py-12 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight md:text-2xl">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/40">
                  <IconClock className="h-4 w-4" />
                </span>
                Segera ditutup
              </h2>
              <p className="mt-1 text-sm text-muted">Deadline 14 hari ke depan. Jangan sampai kelewat.</p>
            </div>
            <Link href="/kalender" className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline sm:flex">
              Lihat kalender <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {closing.map((o) => (
              <OpportunityCard key={o.id} opp={o} />
            ))}
          </div>
        </section>
      )}

      {/* ── JENJANG ──────────────────────────────────────────── */}
      <section className="border-y bg-[var(--surface-2)]/60">
        <div className="container-xl py-12 md:py-16">
          <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">Mulai dari jenjangmu</h2>
          <p className="mt-1 text-sm text-muted">
            Pilih tingkat pendidikan — semua lomba dan beasiswa yang relevan langsung tersaring.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {LEVELS.map((l) => (
              <Link
                key={l.value}
                href={`/jenjang/${l.value}`}
                className="surface card-hover focus-ring group rounded-xl p-4"
              >
                <div className="text-sm font-bold">{l.label}</div>
                <p className="mt-1 clamp-2 text-[11px] leading-relaxed text-muted">{l.blurb}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100">
                  Jelajahi <IconArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEASISWA PILIHAN ─────────────────────────────────── */}
      {featuredBeasiswa.length > 0 && (
        <section className="container-xl py-12 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight md:text-2xl">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-mint-50 text-mint-600 dark:bg-mint-950/40">
                  <IconCap className="h-4 w-4" />
                </span>
                Beasiswa pilihan
              </h2>
              <p className="mt-1 text-sm text-muted">Dalam & luar negeri, dari penyelenggara terpercaya.</p>
            </div>
            <Link href="/beasiswa" className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline sm:flex">
              Semua beasiswa <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredBeasiswa.map((o) => (
              <OpportunityCard key={o.id} opp={o} compact />
            ))}
          </div>
        </section>
      )}

      {/* ── LOMBA PILIHAN ────────────────────────────────────── */}
      {featuredLomba.length > 0 && (
        <section className="border-y bg-[var(--surface-2)]/60">
          <div className="container-xl py-12 md:py-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight md:text-2xl">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40">
                    <IconTrophy className="h-4 w-4" />
                  </span>
                  Lomba yang lagi ramai
                </h2>
                <p className="mt-1 text-sm text-muted">Olimpiade, karya tulis, desain, sampai hackathon.</p>
              </div>
              <Link href="/lomba" className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline sm:flex">
                Semua lomba <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredLomba.map((o) => (
                <OpportunityCard key={o.id} opp={o} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TOPIK ────────────────────────────────────────────── */}
      <section className="container-xl py-12 md:py-16">
        <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">Jelajahi per bidang</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {[...topicLomba, ...topicBeasiswa].map((t) => (
            <Link
              key={t.slug}
              href={`/topik/${t.slug}`}
              className="focus-ring rounded-full border bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium transition hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-brand-900/30"
            >
              {t.name}
            </Link>
          ))}
        </div>
      </section>

      {/* ── BARU DIVERIFIKASI ────────────────────────────────── */}
      {latest.items.length > 0 && (
        <section className="container-xl pb-12 md:pb-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">Baru masuk & diverifikasi</h2>
              <p className="mt-1 text-sm text-muted">Diperbarui berkala oleh tim kurasi.</p>
            </div>
            <Link href="/cari?sort=newest" className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline sm:flex">
              Semua terbaru <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latest.items.map((o) => (
              <OpportunityCard key={o.id} opp={o} />
            ))}
          </div>
        </section>
      )}

      {/* ── KENAPA ───────────────────────────────────────────── */}
      <section className="border-t bg-[var(--surface-2)]/60">
        <div className="container-xl py-12 md:py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: IconCheck,
                title: "Sumber jelas, tanggal jelas",
                body: "Tiap halaman mencantumkan situs resmi penyelenggara dan kapan terakhir diverifikasi. Kalau deadline belum diumumkan, kami bilang apa adanya.",
              },
              {
                icon: IconSearch,
                title: "Filter yang nggak bikin pusing",
                body: "Jenjang, wilayah, online/offline, gratis, full funding, sampai sisa waktu. Semua bisa dibagikan lewat link.",
              },
              {
                icon: IconCalendar,
                title: "Kalender & pengingat",
                body: "Simpan yang menarik, ekspor ke Google Calendar atau unduh file .ics, jadi deadline nggak lewat begitu saja.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border bg-[var(--surface)] text-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
