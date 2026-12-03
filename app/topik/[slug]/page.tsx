import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allTopicsServer, itemsByTopic } from "@/lib/data-server";
import { OpportunityCard } from "@/components/opportunity-card";

export function generateStaticParams() {
  return allTopicsServer.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = allTopicsServer.find((t) => t.slug === slug);
  if (!topic) return { title: "Tidak ditemukan" };
  return {
    title: `Lomba & Beasiswa ${topic.name}`,
    description: topic.description ?? `Kumpulan lomba dan beasiswa bidang ${topic.name} terbaru dengan deadline terverifikasi.`,
    alternates: { canonical: `/topik/${slug}` },
  };
}

export default async function TopikPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = allTopicsServer.find((t) => t.slug === slug);
  if (!topic) notFound();

  const items = itemsByTopic(slug, 48);

  return (
    <div className="container-xl py-8 md:py-12">
      <header className="max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">{topic.name}</h1>
        {topic.description && <p className="mt-2 text-sm leading-relaxed text-muted md:text-[15px]">{topic.description}</p>}
        <p className="mt-3 text-sm text-muted">
          <strong className="font-bold text-[var(--foreground)]">{items.length}</strong> info terverifikasi.
        </p>
      </header>

      {items.length === 0 ? (
        <p className="surface mt-8 rounded-2xl p-8 text-center text-sm text-muted">
          Belum ada info untuk bidang ini. Cek lagi nanti, atau telusuri lewat menu Lomba / Beasiswa.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((o) => (
            <OpportunityCard key={o.id} opp={o} compact />
          ))}
        </div>
      )}
    </div>
  );
}
