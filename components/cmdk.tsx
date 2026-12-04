"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Tangkap Cmd/Ctrl+K → lompat ke /cari dan fokus ke input.
 * Dipasang sekali di header supaya aktif di seluruh halaman.
 */
export function CmdKHandler() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const isMod = e.metaKey || e.ctrlKey;
      if (!isMod) return;
      if (e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      if (pathname.startsWith("/cari")) {
        // sudah di halaman cari: langsung fokus input
        const input = document.querySelector<HTMLInputElement>("input[type='search']");
        input?.focus();
        input?.select();
      } else {
        router.push("/cari?focus=1");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pathname, router]);

  return null;
}
