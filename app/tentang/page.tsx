import type { Metadata } from "next";
import Link from "next/link";
import { site, contactIssuesUrl } from "@/lib/site";
import { IconCheck, IconExternal } from "@/components/icons";

export const metadata: Metadata = {
  title: "Tentang & Metode Sumber",
  description: "Bagaimana Learn Xperience mengumpulkan, memverifikasi, dan memperbarui informasi lomba dan beasiswa.",
  alternates: { canonical: "/tentang" },
};

export default function TentangPage() {
  return (
    <div className="container-xl max-w-3xl py-10 md:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight">Tentang Learn Xperience</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        Learn Xperience adalah katalog lomba dan beasiswa untuk pelajar serta mahasiswa Indonesia.
        Tujuannya sederhana: bikin informasi yang biasanya tersebar di banyak situs, grup WhatsApp,
        dan akun media sosial jadi satu tempat yang rapi, jujur, dan gampang dipakai.
      </p>

      <h2 className="mt-8 text-lg font-bold">Bagaimana info dikumpulkan</h2>
      <ol className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">
        <li><strong className="text-[var(--foreground)]">1. Sumber resmi saja.</strong> Info diambil dari situs penyelenggara: kementerian, kampus, yayasan, atau perusahaan. Bukan dari akun agregator yang tidak jelas asalnya.</li>
        <li><strong className="text-[var(--foreground)]">2. Diringkas, bukan disalin.</strong> Kami menulis ringkasan sendiri dan selalu menautkan halaman sumber di setiap detail.</li>
        <li><strong className="text-[var(--foreground)]">3. Dicek berkala.</strong> Setiap item punya tanggal verifikasi. Link pendaftaran diperiksa otomatis; item yang lama tidak dicek ditandai.</li>
        <li><strong className="text-[var(--foreground)]">4. Tidak menebak.</strong> Kalau tanggal belum diumumkan, kami tulis “belum diumumkan” — bukan mengarang tanggal.</li>
      </ol>

      <h2 className="mt-8 text-lg font-bold">Yang perlu kamu ingat</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        Meski sudah dicek, penyelenggara bisa mengubah jadwal kapan saja. Selalu buka halaman resmi
        sebelum mendaftar atau membayar apa pun. Kalau kamu menemukan info yang salah atau sudah
        usang, laporkan lewat{" "}
        <Link href="/laporkan" className="font-semibold text-brand-600 hover:underline">halaman laporan</Link>.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {[
          "Tanpa akun, tanpa paywall untuk info dasar.",
          "Tidak menjual data pengunjung.",
          "Bookmark tersimpan di browser kamu sendiri.",
          "API publik & RSS tersedia untuk semua.",
        ].map((t) => (
          <div key={t} className="flex items-start gap-2 rounded-xl border p-3 text-sm">
            <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint-600" />
            <span>{t}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-bold">Kontak</h2>
      <p className="mt-2 text-[15px] text-muted">
        Pertanyaan, kerja sama, atau permintaan koreksi/hapus data: buka{" "}
        <a href={contactIssuesUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-600 hover:underline">
          GitHub Issues kami <IconExternal className="h-3.5 w-3.5" />
        </a>{" "}
        atau lewat{" "}
        <Link href="/laporkan" className="font-semibold text-brand-600 hover:underline">halaman laporan</Link>.{" "}
        {site.email && (
          <>
            Bisa juga email ke{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-brand-600 hover:underline">{site.email}</a>.
          </>
        )}
      </p>
      <p className="mt-2 text-[15px] text-muted">
        Untuk developer, data tersedia lewat{" "}
        <a href={`${site.base}/api/v1/opportunities.json`} className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">
          API publik <IconExternal className="h-3.5 w-3.5" />
        </a>{" "}
        dan <a href={`${site.base}/feed.xml`} className="font-semibold text-brand-600 hover:underline">RSS</a>.
      </p>

      <p className="mt-10 border-t pt-4 text-xs text-muted">
        Catatan: situs ini tidak berafiliasi dengan penyelenggara mana pun. Nama program dan logo
        adalah milik masing-masing pemegang hak.
      </p>
    </div>
  );
}
