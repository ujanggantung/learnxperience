import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getItem, relatedItems, allItems } from "@/lib/data-server";
import { DetailView } from "@/components/detail-view";
import { site } from "@/lib/site";
import { breadcrumbJsonLd, itemJsonLd, jsonLdScript } from "@/lib/jsonld";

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
    openGraph: {
      title: opp.title,
      description: opp.summary,
      type: "article",
      url: `${site.url}/beasiswa/${opp.slug}`,
      images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: opp.title }],
    },
  };
}

export default async function BeasiswaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const opp = getItem(slug);
  if (!opp || opp.type !== "beasiswa") notFound();

  const item = itemJsonLd(opp);
  const breadcrumb = breadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Beasiswa", path: "/beasiswa" },
    { name: opp.title, path: `/beasiswa/${opp.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(item) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }} />
      <DetailView opp={opp} related={relatedItems(opp)} />
    </>
  );
}
