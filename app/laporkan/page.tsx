"use client";

import { useState } from "react";
import { site, contactIssuesUrl } from "@/lib/site";
import { IconCheck } from "@/components/icons";

export default function LaporkanPage() {
  const [opp, setOpp] = useState("");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);

  const subject = `[Koreksi Info] ${opp ? opp : "info usang"} — Learn Xperience`;
  const body = `Halo tim Learn Xperience,

Saya menemukan info yang perlu dikoreksi:

${message || "}(jelaskan di sini)"}

Info terkait: ${opp || "(slug halaman)"}
Kontak balasan: ${contact || "(opsional)"}
`;

  const mailto = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : null;
  const issuesUrl = contactIssuesUrl(subject, body);

  return (
    <div className="container-xl max-w-xl py-10 md:py-14">
      <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">Laporkan info salah / usang</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Bantu kami menjaga akurasi. Tulis apa yang salah — deadline bergeser, link mati, syarat
        berubah, atau info yang sudah tidak berlaku.
      </p>

      {sent && (
        <div className="mt-6 flex items-start gap-2 rounded-xl border border-mint-300 bg-mint-50 p-4 text-sm text-mint-800 dark:border-mint-700 dark:bg-mint-950/40 dark:text-mint-200">
          <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Aplikasi email kamu terbuka dengan laporan yang sudah terisi. Kirim saja — tim kurasi akan menindaklanjuti.</span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="opp" className="mb-1.5 block text-[13px] font-semibold">
            Halaman yang dilaporkan <span className="font-normal text-muted">(opsional)</span>
          </label>
          <input
            id="opp"
            value={opp}
            onChange={(e) => setOpp(e.target.value)}
            placeholder="mis. lpdp-beasiswa-luar-negeri"
            className="h-11 w-full rounded-xl border bg-[var(--surface)] px-3 text-sm outline-none focus:border-brand-400"
          />
        </div>
        <div>
          <label htmlFor="msg" className="mb-1.5 block text-[13px] font-semibold">
            Apa yang salah?
          </label>
          <textarea
            id="msg"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            minLength={10}
            placeholder="Deadline di halaman resmi sudah bergeser ke…"
            className="w-full rounded-xl border bg-[var(--surface)] p-3 text-sm outline-none focus:border-brand-400"
          />
        </div>
        <div>
          <label htmlFor="contact" className="mb-1.5 block text-[13px] font-semibold">
            Email balasan <span className="font-normal text-muted">(opsional)</span>
          </label>
          <input
            id="contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="h-11 w-full rounded-xl border bg-[var(--surface)] px-3 text-sm outline-none focus:border-brand-400"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex h-11 items-center rounded-xl bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Kirim via GitHub Issues
          </a>
          {mailto && (
            <a
              href={mailto}
              onClick={() => setSent(true)}
              className="focus-ring inline-flex h-11 items-center rounded-xl border px-5 text-sm font-semibold hover:border-brand-400"
            >
              Kirim lewat email
            </a>
          )}
        </div>
        <p className="text-xs leading-relaxed text-muted">
          Laporan lewat GitHub terbuka untuk publik (bisa dilihat semua orang) dan dilacak sampai
          beres — jangan cantumkan data pribadi sensitif di sana.
        </p>
      </div>
    </div>
  );
}
