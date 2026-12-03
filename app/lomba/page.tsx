import type { Metadata } from "next";
import { ListingView } from "@/components/listing-view";
import { allCards, allTopicsServer } from "@/lib/data-server";

export const metadata: Metadata = {
  title: "Lomba Terbaru 2026/2027 — Pelajar & Mahasiswa",
  description:
    "Kumpulan lomba terbaru untuk SD, SMP, SMA/SMK, dan mahasiswa: olimpiade sains, karya tulis, desain, hackathon, dan banyak lagi. Deadline terverifikasi dari sumber resmi.",
  alternates: { canonical: "/lomba" },
};

export default function LombaPage() {
  return <ListingView type="lomba" cards={allCards} topics={allTopicsServer} />;
}
