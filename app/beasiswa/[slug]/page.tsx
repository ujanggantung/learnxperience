import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getItem, relatedItems, allItems } from "@/lib/data-server";
import { DetailView } from "@/components/detail-view";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return allItems.filter((o) => o.type === "beasiswa").map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const opp = getItem(slug);
  if (!opp || opp.type !== "beasiswa") return { title: "Tidak ditemukan" };
  return {
    title: opp.title,
    description: opp.summary,
    alternates: { canonical: `/beasiswa/${opp.slug}` },
    openGraph: { title: opp.title, description: opp.summary, type: "article", url: `${site.url}/beasiswa/${opp.slug}` },
  };
}

export default async function BeasiswaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const opp = getItem(slug);
  if (!opp || opp.type !== "beasiswa") notFound();
  return <DetailView opp={opp} related={relatedItems(opp)} />;
}
