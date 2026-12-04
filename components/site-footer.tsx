import Link from "next/link";
import { site } from "@/lib/site";
import { LEVELS } from "@/lib/site";
import { IconRss } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-[var(--surface-2)]">
      <div className="container-xl grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-extrabold text-white">
              LX
            </span>
            <span className="font-extrabold tracking-tight">LearnXperience</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Katalog lomba & beasiswa dalam dan luar negeri. Setiap info mencantumkan sumber resmi
            dan tanggal verifikasi — biar kamu nggak salah tanggal.
          </p>
          <a
            href={`${site.base}/feed.xml`}
            className="focus-ring mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:underline"
          >
            <IconRss className="h-4 w-4" /> RSS feed
          </a>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Jelajahi</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-brand-600" href="/lomba">Semua lomba</Link></li>
            <li><Link className="hover:text-brand-600" href="/beasiswa">Semua beasiswa</Link></li>
            <li><Link className="hover:text-brand-600" href="/kalender">Kalender deadline</Link></li>
            <li><Link className="hover:text-brand-600" href="/cari">Pencarian</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Jenjang</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {LEVELS.map((l) => (
              <li key={l.value}>
                <Link className="hover:text-brand-600" href={`/jenjang/${l.value}`}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Info</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-brand-600" href="/tentang">Tentang & metode sumber</Link></li>
            <li><Link className="hover:text-brand-600" href="/laporkan">Laporkan info salah</Link></li>
            <li><a className="hover:text-brand-600" href={`${site.base}/api/v1/opportunities.json`}>API publik</a></li>
            <li><a className="hover:text-brand-600" href={site.repo} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            {site.email && <li><a className="hover:text-brand-600" href={`mailto:${site.email}`}>{site.email}</a></li>}
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="container-xl flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Dibuat untuk pelajar & mahasiswa Indonesia.</p>
          <p>
            Semua info adalah ringkasan. Selalu cek halaman resmi penyelenggara sebelum mendaftar.
          </p>
        </div>
      </div>
    </footer>
  );
}
