import type { Metadata } from "next";
import { ListingView } from "@/components/listing-view";
import { allCards, allTopicsServer } from "@/lib/data-server";

export const metadata: Metadata = {
  title: "Beasiswa Dalam & Luar Negeri 2026/2027",
  description:
    "Kumpulan beasiswa S1, S2, S3 dalam negeri dan luar negeri: BPI, LPDP, Chevening, DAAD, MEXT, dan lainnya. Syarat, benefit, dan deadline terverifikasi.",
  alternates: { canonical: "/beasiswa" },
};

export default function BeasiswaPage() {
  return <ListingView type="beasiswa" cards={allCards} topics={allTopicsServer} />;
}
