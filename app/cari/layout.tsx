import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cari Lomba & Beasiswa",
  description: "Cari lomba dan beasiswa berdasarkan kata kunci — jenjang, negara, bidang, atau nama penyelenggara.",
  alternates: { canonical: "/cari" },
};

export default function CariLayout({ children }: { children: React.ReactNode }) {
  return children;
}
