/**
 * Tipe data yang dipakai lintas server & client.
 * Sumber: lib/generated/items.json + cards.json (dibuat oleh scripts/export-dataset.ts).
 */
export type OppType = "lomba" | "beasiswa";
export type Scope = "nasional" | "internasional";
export type Mode = "online" | "offline" | "hybrid";

export interface Opp {
  id: number;
  slug: string;
  type: OppType;
  title: string;
  summary: string;
  descriptionMd: string;
  organizerName: string;
  organizerUrl: string | null;
  levels: string[];
  scope: Scope;
  country: string;
  city: string | null;
  mode: Mode;
  topics: string[];
  deadline: string | null;
  deadlineNote: string | null;
  opensAt: string | null;
  eventStart: string | null;
  eventEnd: string | null;
  prizeText: string | null;
  prizeAmountIdr: number | null;
  isFree: boolean;
  feeAmountIdr: number | null;
  fundingType: string | null;
  benefitsMd: string | null;
  requirementsMd: string | null;
  registrationUrl: string | null;
  sourceUrl: string | null;
  contactText: string | null;
  language: string | null;
  status: string;
  featured: boolean;
  verifiedAt: string | null;
  staleAfterDays: number | null;
  linkStatus: string | null;
  linkCheckedAt: string | null;
  viewCount: number;
  saveCount: number;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface TopicRow {
  slug: string;
  name: string;
  kind: "lomba" | "beasiswa" | "both";
  description: string | null;
}
