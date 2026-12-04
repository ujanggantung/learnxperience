import Link from "next/link";
import type { Opp } from "@/lib/data-types";
import { compactIdr, deadlineInfo, formatDateId, levelsLabel, timeAgoId, todayWib } from "@/lib/format";
import { LEVEL_LABEL, site } from "@/lib/site";
import { Markdown } from "@/lib/markdown";
import { SaveButton } from "@/components/save-button";
import { ShareButton } from "@/components/share-button";
import { OpportunityCard } from "@/components/opportunity-card";
import {
  IconArrowRight, IconBuilding, IconCalendar, IconCap, IconCheck, IconClock, IconExternal,
  IconGlobe, IconMapPin, IconTrophy,
} from "@/components/icons";

export function DetailView({
  opp,
  related,
}: {
  opp: Opp;
  related: Opp[];
}) {
  const dl = deadlineInfo(opp.deadline, opp.deadlineNote);
  const isLomba = opp.type === "lomba";
  const closed = dl.tone === "closed";

  return (
    <div className="container-xl py-6 md:py-10">
      <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand-600">Beranda</Link>
        <span>/</span>
        <Link href={`/${opp.type}`} className="hover:text-brand-600">{isLomba ? "Lomba" : "Beasiswa"}</Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">{levelsLabel(opp.levels)}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${
              isLomba
                ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                : "bg-mint-50 text-mint-700 dark:bg-mint-950/50 dark:text-mint-300"
            }`}>
              {isLomba ? <IconTrophy className="h-3.5 w-3.5" /> : <IconCap className="h-3.5 w-3.5" />}
              {isLomba ? "Lomba" : "Beasiswa"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold text-muted">
              <IconGlobe className="h-3.5 w-3.5" /> {opp.scope === "internasional" ? opp.country : "Indonesia"}
            </span>
            {opp.featured && (
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                Pilihan editor
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">{opp.title}</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{opp.summary}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <IconBuilding className="h-4 w-4" /> {opp.organizerName}
            </span>
            {opp.city && (
              <span className="inline-flex items-center gap-1.5">
                <IconMapPin className="h-4 w-4" /> {opp.city}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <IconCheck className="h-4 w-4 text-mint-600" /> {timeAgoId(opp.verifiedAt)}
            </span>
          </div>

          {closed && (
            <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-600/40 dark:bg-amber-500/10 dark:text-amber-200">
              <strong>Pendaftaran sudah ditutup.</strong> Halaman ini disimpan sebagai arsip. Lihat
              pilihan {isLomba ? "lomba" : "beasiswa"} lain yang masih buka di bawah.
            </div>
          )}

          {/* Info penting */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <InfoTile label="Deadline" value={opp.deadline ? formatDateId(opp.deadline) : dl.tone === "waiting" || dl.tone === "info" ? "Belum diumumkan" : "Terbuka"} sub={dl.tone === "soon" || dl.tone === "today" ? dl.label : undefined} accent />
            <InfoTile label="Jenjang" value={opp.levels.map((l) => LEVEL_LABEL[l]).join(", ")} />
            <InfoTile label="Biaya" value={opp.isFree ? "Gratis" : compactIdr(opp.feeAmountIdr) || "Berbayar"} />
            <InfoTile label="Pelaksanaan" value={opp.mode === "online" ? "Online" : opp.mode === "hybrid" ? "Hybrid" : "Offline"} />
          </div>

          {opp.deadlineNote && (
            <p className="mt-3 rounded-lg bg-[var(--surface-2)] px-3 py-2 text-[13px] text-muted">
              <IconClock className="mr-1 inline h-3.5 w-3.5" /> {opp.deadlineNote}
            </p>
          )}

          <section className="mt-8">
            <h2 className="text-lg font-bold tracking-tight">Tentang {isLomba ? "lomba" : "beasiswa"} ini</h2>
            <div className="mt-2">
              <Markdown text={opp.descriptionMd} />
            </div>
          </section>

          {opp.benefitsMd && (
            <section className="mt-8">
              <h2 className="text-lg font-bold tracking-tight">{isLomba ? "Hadiah & benefit" : "Yang kamu dapat"}</h2>
              <div className="mt-2"><Markdown text={opp.benefitsMd} /></div>
            </section>
          )}

          {opp.requirementsMd && (
            <section className="mt-8">
              <h2 className="text-lg font-bold tracking-tight">Syarat & ketentuan</h2>
              <div className="mt-2"><Markdown text={opp.requirementsMd} /></div>
            </section>
          )}

          {opp.prizeText && (
            <section className="mt-8 rounded-2xl border bg-[var(--surface-2)] p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold">
                <IconTrophy className="h-4 w-4 text-brand-600" /> Hadiah
              </h2>
              <p className="mt-1.5 text-sm">{opp.prizeText}</p>
            </section>
          )}

          <section className="mt-8">
            <h2 className="text-lg font-bold tracking-tight">Cara mendaftar</h2>
            <ol className="mt-3 space-y-3">
              {[
                `Buka halaman resmi ${opp.organizerName} lewat tombol daftar.`,
                "Baca panduan & syarat di halaman resmi — pastikan kamu memenuhi semuanya.",
                "Siapkan dokumen (identitas, berkas pendukung) dan daftar sebelum deadline.",
              ].map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-muted">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Sumber */}
          <section className="mt-8 rounded-2xl border p-5">
            <h2 className="text-sm font-bold">Sumber & verifikasi</h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              Info di halaman ini diringkas dari halaman resmi penyelenggara. Terakhir dicek{" "}
              <strong className="text-[var(--foreground)]">{timeAgoId(opp.verifiedAt)}</strong>. Kalau
              ada yang berubah, selalu ikuti keterangan resmi.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[13px]">
              <a href={opp.sourceUrl ?? "#"} target="_blank" rel="noopener noreferrer nofollow"
                 className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-medium hover:border-brand-400 hover:text-brand-600">
                Halaman sumber <IconExternal className="h-3.5 w-3.5" />
              </a>
              <Link href={`/laporkan?opp=${opp.slug}`} className="rounded-lg border px-2.5 py-1.5 font-medium text-muted hover:border-brand-400 hover:text-brand-600">
                Laporkan info usang
              </Link>
            </div>
            {opp.linkStatus === "ok" && (
              <p className="mt-2.5 text-xs text-muted">
                Tautan sumber terakhir diperiksa otomatis: <span className="font-semibold text-emerald-600">aktif</span>.
              </p>
            )}
            {opp.linkStatus === "broken" && (
              <p className="mt-2.5 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800">
                Tautan sumber terakhir diperiksa otomatis dan tidak bisa dibuka. Kalau halaman resmi pindah alamat,
                tolong{" "}
                <Link href={`/laporkan?opp=${opp.slug}`} className="font-semibold underline">laporkan di sini</Link>.
              </p>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="surface rounded-2xl p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Batas pendaftaran</p>
            <p className={`mt-1 text-2xl font-extrabold tracking-tight ${dl.tone === "closed" ? "text-muted line-through" : ""}`}>
              {opp.deadline ? formatDateId(opp.deadline, true) : dl.tone === "waiting" || dl.tone === "info" ? "Belum diumumkan" : "Terbuka"}
            </p>
            <div className={`mt-2 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${
              dl.tone === "soon" || dl.tone === "today"
                ? "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                : dl.tone === "closed" || dl.tone === "waiting"
                  ? "bg-[var(--surface-2)] text-muted"
                  : "bg-mint-50 text-mint-700 dark:bg-mint-950/40 dark:text-mint-300"
            }`}>
              <IconClock className="h-3.5 w-3.5" /> {dl.label}
            </div>

            <a
              href={opp.registrationUrl ?? "#"}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="focus-ring mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              Daftar di situs resmi <IconExternal className="h-4 w-4" />
            </a>
            <p className="mt-2 text-center text-[11px] text-muted">Kamu akan diarahkan ke {safeHost(opp.registrationUrl)}</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <SaveButton
                item={{ id: String(opp.id), slug: opp.slug, type: opp.type, title: opp.title, deadline: opp.deadline, deadlineNote: opp.deadlineNote }}
                className="focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition hover:border-brand-400"
              />
              <ShareButton title={opp.title} className="focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition hover:border-brand-400" />
            </div>

            <a
              href={`${site.base}/ics/${opp.slug}.ics`}
              className="focus-ring mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition hover:border-brand-400"
            >
              <IconCalendar className="h-4 w-4" /> Tambah ke kalender (.ics)
            </a>

            <dl className="mt-5 space-y-2.5 border-t pt-4 text-[13px]">
              <Row label="Penyelenggara" value={opp.organizerName} />
              <Row label="Jenjang" value={opp.levels.map((l) => LEVEL_LABEL[l]).join(", ")} />
              <Row label="Lokasi" value={opp.city ? `${opp.city}, ${opp.country}` : opp.country} />
              <Row label="Mode" value={opp.mode === "online" ? "Online" : opp.mode === "hybrid" ? "Hybrid" : "Offline"} />
              {opp.prizeText && <Row label="Hadiah" value={opp.prizeText} />}
              {opp.fundingType && <Row label="Pembiayaan" value={opp.fundingType === "full" ? "Full funding" : opp.fundingType === "partial" ? "Partial funding" : "Tuition only"} />}
            </dl>
          </div>

          <p className="mt-3 px-1 text-[11px] leading-relaxed text-muted">
            Terakhir diperbarui {formatDateId(todayWib())}. Selalu cek halaman resmi sebelum mendaftar.
          </p>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14 border-t pt-10">
          <div className="flex items-end justify-between">
            <h2 className="text-xl font-extrabold tracking-tight">
              {isLomba ? "Lomba" : "Beasiswa"} lain yang mungkin cocok
            </h2>
            <Link href={`/${opp.type}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
              Lihat semua <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <OpportunityCard key={r.id} opp={r} compact />)}
          </div>
        </section>
      )}
    </div>
  );
}

function safeHost(url: string | null): string {
  if (!url) return "situs resmi";
  try {
    return new URL(url).hostname;
  } catch {
    return "situs resmi";
  }
}

function InfoTile({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl border p-3 ${accent ? "border-brand-200 bg-brand-50/60 dark:border-brand-800 dark:bg-brand-900/20" : "bg-[var(--surface)]"}`}>
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-0.5 text-[13px] font-bold leading-snug">{value}</p>
      {sub && <p className="mt-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">{sub}</p>}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
