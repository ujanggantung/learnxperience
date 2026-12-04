import Link from "next/link";
import { site } from "@/lib/site";
import { IconBookmark, IconSearch } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { CmdKHandler } from "@/components/cmdk";

const nav = [
  { href: "/lomba", label: "Lomba" },
  { href: "/beasiswa", label: "Beasiswa" },
  { href: "/kalender", label: "Kalender" },
  { href: "/tentang", label: "Tentang" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-[var(--background)]/85 backdrop-blur-md">
      <CmdKHandler />
      <div className="container-xl flex h-16 items-center gap-3">
        <Link href="/" className="focus-ring flex shrink-0 items-center gap-2 rounded-lg" aria-label={`${site.name} — beranda`}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-extrabold text-white shadow-sm">
            LX
          </span>
          <span className="hidden text-[15px] font-extrabold tracking-tight sm:block">
            Learn<span className="text-brand-600">Xperience</span>
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/cari"
            className="focus-ring flex h-10 items-center gap-2 rounded-xl border bg-[var(--surface-2)] px-3 text-sm text-muted transition hover:border-brand-300 md:w-56"
            aria-label="Cari lomba atau beasiswa"
          >
            <IconSearch className="h-4 w-4 shrink-0" />
            <span className="hidden truncate whitespace-nowrap md:inline">Cari lomba, beasiswa…</span>
            <kbd className="ml-auto hidden rounded border px-1.5 py-0.5 text-[10px] font-semibold md:inline" title="Tekan Ctrl+K atau ⌘K">Ctrl K</kbd>
          </Link>
          <Link
            href="/tersimpan"
            className="focus-ring hidden h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition hover:border-brand-300 sm:flex"
          >
            <IconBookmark className="h-4 w-4" />
            <span className="hidden lg:inline">Tersimpan</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
