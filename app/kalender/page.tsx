import type { Metadata } from "next";
import Link from "next/link";
import { deadlineItems } from "@/lib/data-server";
import { todayWib } from "@/lib/format";
import { DeadlineCalendar } from "@/components/deadline-calendar";
import { IconCalendar } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kalender Deadline Lomba & Beasiswa",
  description:
    "Lihat semua tanggal pendaftaran lomba dan beasiswa dalam satu kalender. Simpan ke Google Calendar atau unduh file .ics.",
  alternates: { canonical: "/kalender" },
};

export default function KalenderPage() {
  const today = todayWib();
  const rows = deadlineItems();

  const items = rows
    .filter((r): r is typeof r & { deadline: string } => !!r.deadline)
    .map((r) => ({ id: r.id, slug: r.slug, type: r.type, title: r.title, deadline: r.deadline, levels: r.levels as string[] }));

  const [y, m] = today.split("-").map(Number);

  return (
    <div className="container-xl py-8 md:py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight md:text-3xl">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/40">
              <IconCalendar className="h-5 w-5" />
            </span>
            Kalender deadline
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted md:text-[15px]">
            Klik tanggal untuk melihat lomba/beasiswa yang tutup hari itu. Unduh semuanya ke
            Google Calendar sekaligus — pengingat otomatis H-3.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`${site.base}/ics/semua.ics`} className="focus-ring inline-flex h-10 items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700">
            Unduh .ics (semua)
          </a>
          <a href={`${site.base}/ics/beasiswa.ics`} className="focus-ring inline-flex h-10 items-center rounded-xl border px-4 text-sm font-semibold hover:border-brand-400">
            Beasiswa saja
          </a>
          <a href={`${site.base}/ics/lomba.ics`} className="focus-ring inline-flex h-10 items-center rounded-xl border px-4 text-sm font-semibold hover:border-brand-400">
            Lomba saja
          </a>
        </div>
      </header>

      <div className="mt-6">
        <DeadlineCalendar items={items} initialYear={y} initialMonth={m - 1} />
      </div>

      <p className="mt-6 text-xs text-muted">
        Kalender memuat deadline dalam ~13 bulan ke depan. Ingin yang lebih spesifik?{" "}
        <Link href="/lomba?deadline=30" className="font-semibold text-brand-600 hover:underline">Lomba tutup ≤30 hari</Link>{" · "}
        <Link href="/beasiswa?deadline=30" className="font-semibold text-brand-600 hover:underline">Beasiswa tutup ≤30 hari</Link>
      </p>
    </div>
  );
}
