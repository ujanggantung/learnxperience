import type { Metadata } from "next";
import { ListingView } from "@/components/listing-view";
import { allCards, allTopicsServer, listItems } from "@/lib/data-server";
import { itemListJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Beasiswa Dalam & Luar Negeri 2026/2027",
  description:
    "Kumpulan beasiswa S1, S2, S3 dalam negeri dan luar negeri: BPI, LPDP, Chevening, DAAD, MEXT, dan lainnya. Syarat, benefit, dan deadline terverifikasi.",
  alternates: { canonical: "/beasiswa" },
};

export default function BeasiswaPage() {
  const items = listItems({ type: "beasiswa", perPage: 200 }).items;
  const itemList = itemListJsonLd(
    "Daftar Beasiswa Dalam & Luar Negeri",
    "Kumpulan beasiswa dalam dan luar negeri untuk pelajar dan mahasiswa Indonesia, dengan deadline terverifikasi dari sumber resmi.",
    items,
    "/beasiswa",
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(itemList) }} />
      <ListingView type="beasiswa" cards={allCards} topics={allTopicsServer} />
    </>
  );
}
