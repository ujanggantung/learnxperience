"use client";

/**
 * Shortcut global ⌘K / Ctrl+K → lompat ke halaman cari dan fokuskan input.
 * Mount sekali di root layout.
 */
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function CommandK() {
  const router = useRouter();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        router.push("/cari?focus=1");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return null;
}
