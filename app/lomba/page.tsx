import type { Metadata } from "next";
import { ListingView } from "@/components/listing-view";
import { allCards, allTopicsServer, listItems } from "@/lib/data-server";
import { itemListJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Lomba Terbaru 2026/2027 — Pelajar & Mahasiswa",
  description:
    "Kumpulan lomba terbaru untuk SD, SMP, SMA/SMK, dan mahasiswa: olimpiade sains, karya tulis, desain, hackathon, dan banyak lagi. Deadline terverifikasi dari sumber resmi.",
  alternates: { canonical: "/lomba" },
};

export default function LombaPage() {
  const items = listItems({ type: "lomba", perPage: 200 }).items;
  const itemList = itemListJsonLd(
    "Daftar Lomba Terbaru",
    "Kumpulan lomba terbaru untuk pelajar dan mahasiswa di Indonesia, dengan deadline terverifikasi dari sumber resmi.",
    items,
    "/lomba",
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(itemList) }} />
      <ListingView type="lomba" cards={allCards} topics={allTopicsServer} />
    </>
  );
}
