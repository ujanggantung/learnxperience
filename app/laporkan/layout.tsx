import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laporkan Info Salah atau Usang",
  description: "Temukan info lomba atau beasiswa yang salah, usang, atau link-nya mati? Laporkan ke tim Learn Xperience.",
  alternates: { canonical: "/laporkan" },
};

export default function LaporkanLayout({ children }: { children: React.ReactNode }) {
  return children;
}
