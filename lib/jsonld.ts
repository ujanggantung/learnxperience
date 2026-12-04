/**
 * Pembangun JSON-LD (schema.org) untuk halaman detail, listing, dan beranda.
 * Hanya memakai field yang benar-benar ada — tanggal null TIDAK dikarang.
 */
import type { Opp } from "@/lib/data-types";
import { site } from "@/lib/site";

type Json = Record<string, unknown>;

function absoluteUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${site.base}${p}`;
}

/** Strip markdown kasar → teks polos untuk description. */
function plain(md: string | null | undefined, max = 240): string {
  if (!md) return "";
  const text = md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export function organizationJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/og.png"),
    sameAs: [site.repo],
    ...(site.email ? { email: site.email } : {}),
    inLanguage: "id-ID",
  };
}

export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: "id-ID",
    publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/cari")}/?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Lomba → Event (schema.org tidak punya tipe "Scholarship"). */
function eventJsonLd(o: Opp): Json {
  const node: Json = {
    "@type": "Event",
    name: o.title,
    description: plain(o.descriptionMd) || o.summary,
    url: absoluteUrl(`/${o.type}/${o.slug}`),
    organizer: {
      "@type": "Organization",
      name: o.organizerName,
      ...(o.organizerUrl ? { url: o.organizerUrl } : {}),
    },
    inLanguage: o.language ?? "id",
    eventAttendanceMode:
      o.mode === "online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : o.mode === "hybrid"
          ? "https://schema.org/MixedEventAttendanceMode"
          : "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: o.isFree,
  };

  if (o.city || o.country) {
    node.location = {
      "@type": o.mode === "online" ? "VirtualLocation" : "Place",
      name: [o.city, o.country].filter(Boolean).join(", ") || undefined,
      ...(o.city ? { address: { "@type": "PostalAddress", addressLocality: o.city, addressCountry: o.country } } : {}),
    };
  }

  // Tanggal hanya kalau benar-benar ada — jangan dikarang.
  if (o.eventStart && o.eventEnd) {
    node.startDate = o.eventStart;
    node.endDate = o.eventEnd;
  } else if (o.eventStart) {
    node.startDate = o.eventStart;
  }

  const offer: Json = {
    "@type": "Offer",
    url: o.registrationUrl ?? o.sourceUrl ?? absoluteUrl(`/${o.type}/${o.slug}`),
    price: o.isFree ? "0" : o.feeAmountIdr != null ? String(o.feeAmountIdr) : undefined,
    priceCurrency: "IDR",
    availability: "https://schema.org/InStock",
    validFrom: o.opensAt ?? undefined,
  };
  if (o.deadline) offer.priceValidUntil = o.deadline;
  node.offers = offer;

  return node;
}

/** Beasiswa → EducationalOccupationalProgram. */
function programJsonLd(o: Opp): Json {
  const node: Json = {
    "@type": "EducationalOccupationalProgram",
    name: o.title,
    description: plain(o.descriptionMd) || o.summary,
    url: absoluteUrl(`/${o.type}/${o.slug}`),
    provider: {
      "@type": "Organization",
      name: o.organizerName,
      ...(o.organizerUrl ? { url: o.organizerUrl } : {}),
    },
    inLanguage: o.language ?? "id",
    educationalProgramMode: o.mode === "online" ? "online" : o.mode === "hybrid" ? "blended" : "full-time",
    isAccessibleForFree: o.isFree,
  };

  if (o.country) {
    node.areaServed = { "@type": "Country", name: o.country };
  }

  if (o.fundingType) {
    node.financialAidEligible =
      o.fundingType === "full"
        ? { "@type": "Scholarship", name: "Full funding / beasiswa penuh" }
        : o.fundingType === "partial"
          ? { "@type": "Scholarship", name: "Partial funding" }
          : undefined;
  }

  // applicationDeadline boleh Date ATAU Text — pakai text jujur bila tanggal belum diumumkan.
  if (o.deadline) {
    node.applicationDeadline = o.deadline;
  } else if (o.deadlineNote) {
    node.applicationDeadline = o.deadlineNote;
  }
  if (o.opensAt) node.applicationStartDate = o.opensAt;

  return node;
}

export function itemJsonLd(o: Opp): Json {
  const base = o.type === "lomba" ? eventJsonLd(o) : programJsonLd(o);
  return {
    "@context": "https://schema.org",
    ...base,
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/${o.type}/${o.slug}`) },
    ...(o.sourceUrl ? { sameAs: [o.sourceUrl] } : {}),
  };
}

export function itemListJsonLd(
  name: string,
  description: string,
  items: Opp[],
  listPath: string,
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    url: absoluteUrl(listPath),
    numberOfItems: items.length,
    itemListElement: items.map((o, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: o.title,
      url: absoluteUrl(`/${o.type}/${o.slug}`),
    })),
  };
}

/** Serialize ke string aman-untuk-<script> (hindari </script> bocor). */
export function jsonLdScript(data: Json): string {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
