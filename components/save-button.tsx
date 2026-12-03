"use client";

import { useEffect, useState } from "react";
import { IconBookmark } from "@/components/icons";

export interface SavedItem {
  id: string;
  slug: string;
  type: string;
  title: string;
  deadline: string | null;
  deadlineNote: string | null;
  savedAt: number;
}

const KEY = "learnxperience:saved";

export function readSaved(): SavedItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as SavedItem[];
  } catch {
    return [];
  }
}

function writeSaved(items: SavedItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("lx:saved-changed"));
}

export function SaveButton({
  item,
  className,
  showLabel = true,
}: {
  item: Omit<SavedItem, "savedAt">;
  className?: string;
  showLabel?: boolean;
}) {
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSaved(readSaved().some((s) => s.id === item.id));
    const onChange = () => setSaved(readSaved().some((s) => s.id === item.id));
    window.addEventListener("lx:saved-changed", onChange);
    return () => window.removeEventListener("lx:saved-changed", onChange);
  }, [item.id]);

  function toggle() {
    const items = readSaved();
    if (items.some((s) => s.id === item.id)) {
      writeSaved(items.filter((s) => s.id !== item.id));
      setSaved(false);
    } else {
      writeSaved([{ ...item, savedAt: Date.now() }, ...items]);
      setSaved(true);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={mounted ? saved : false}
      className={
        className ??
        `focus-ring inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition ${
          saved
            ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
            : "hover:border-brand-400"
        }`
      }
    >
      <IconBookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
      {showLabel && <span>{saved ? "Tersimpan" : "Simpan"}</span>}
    </button>
  );
}
