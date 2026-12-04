import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="container-xl flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-6xl font-extrabold tracking-tight text-brand-600">404</p>
      <h1 className="mt-3 text-xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-1.5 max-w-sm text-sm text-muted">
        Mungkin sudah dihapus, atau link-nya salah ketik. Coba mulai dari daftar lomba dan beasiswa.
      </p>
      <div className="mt-6 flex gap-2">
        <Link href="/lomba" className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Lomba</Link>
        <Link href="/beasiswa" className="rounded-xl border px-4 py-2.5 text-sm font-semibold hover:border-brand-400">Beasiswa</Link>
        <Link href="/" className="rounded-xl border px-4 py-2.5 text-sm font-semibold hover:border-brand-400">Beranda</Link>
      </div>
    </div>
  );
}
