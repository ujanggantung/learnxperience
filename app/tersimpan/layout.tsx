import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tersimpan",
  description: "Lomba dan beasiswa yang kamu simpan — tersimpan di browser, tanpa akun.",
  robots: { index: false },
};

export default function TersimpanLayout({ children }: { children: React.ReactNode }) {
  return children;
}
