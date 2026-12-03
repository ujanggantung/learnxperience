"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconCap, IconBookmark, IconHome, IconTrophy } from "@/components/icons";

const items = [
  { href: "/", label: "Beranda", icon: IconHome },
  { href: "/lomba", label: "Lomba", icon: IconTrophy },
  { href: "/beasiswa", label: "Beasiswa", icon: IconCap },
  { href: "/tersimpan", label: "Tersimpan", icon: IconBookmark },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-[var(--background)]/95 backdrop-blur-md md:hidden"
      aria-label="Navigasi bawah"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-4">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                className={`focus-ring flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${
                  active ? "text-brand-600" : "text-muted"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <Icon className={`h-5 w-5 ${active ? "stroke-[2.2]" : ""}`} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
