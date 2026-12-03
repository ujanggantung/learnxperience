"use client";

import { useState } from "react";
import { IconShare } from "@/components/icons";

export function ShareButton({ title, className }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* user batal → lanjut copy */
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={share}
      className={
        className ??
        "focus-ring inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition hover:border-brand-400"
      }
    >
      <IconShare className="h-4 w-4" />
      {copied ? "Link dikopy!" : "Bagikan"}
    </button>
  );
}
