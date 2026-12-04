import {
  pgTable, pgEnum, uuid, text, date, boolean, integer, bigint,
  index, uniqueIndex, jsonb, timestamp,
} from "drizzle-orm/pg-core";

// ── enums ────────────────────────────────────────────────────────────────
export const oppType = pgEnum("opp_type", ["lomba", "beasiswa"]);
export const levelEnum = pgEnum("level", [
  "sd", "smp", "sma", "smk", "d3", "s1", "s2", "s3", "guru", "umum",
]);
export const scopeEnum = pgEnum("scope", ["nasional", "internasional"]);
export const modeEnum = pgEnum("mode", ["online", "offline", "hybrid"]);
export const statusEnum = pgEnum("status", ["draft", "review", "published", "archived"]);
export const linkEnum = pgEnum("link_status", ["unknown", "ok", "broken"]);

// ── opportunities (lomba + beasiswa) ────────────────────────────────────
export const opportunities = pgTable("opportunities", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  type: oppType("type").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(), // <=160 char, dipakai kartu + meta desc
  descriptionMd: text("description_md").notNull(),
  organizerName: text("organizer_name").notNull(),
  organizerUrl: text("organizer_url"),
  levels: levelEnum("levels").array().notNull(),
  scope: scopeEnum("scope").notNull(),
  country: text("country").notNull().default("Indonesia"),
  city: text("city"),
  mode: modeEnum("mode").notNull().default("online"),
  topics: text("topics").array().notNull().default([]),

  // jadwal
  deadline: date("deadline"), // null = tanggal belum diumumkan (lihat deadlineNote)
  deadlineNote: text("deadline_note"),
  opensAt: date("opens_at"),
  eventStart: date("event_start"),
  eventEnd: date("event_end"),

  // hadiah & biaya
  prizeText: text("prize_text"),
  prizeAmountIdr: bigint("prize_amount_idr", { mode: "number" }),
  isFree: boolean("is_free").notNull().default(true),
  feeAmountIdr: bigint("fee_amount_idr", { mode: "number" }),
  fundingType: text("funding_type"), // beasiswa: full | partial | tuition-only | null
  benefitsMd: text("benefits_md"),
  requirementsMd: text("requirements_md"),
  eligibility: jsonb("eligibility").$type<{
    minGpa?: number;
    majors?: string[];
    ielts?: number;
    toefl?: number;
    ageMax?: number;
    notes?: string;
  }>(),

  // tautan
  registrationUrl: text("registration_url").notNull(),
  sourceUrl: text("source_url").notNull(),
  contactText: text("contact_text"),

  // operasional
  language: text("language").default("id"),
  status: statusEnum("status").notNull().default("draft"),
  featured: boolean("featured").notNull().default(false),
  verifiedAt: timestamp("verified_at", { withTimezone: true }),
  staleAfterDays: integer("stale_after_days").notNull().default(30),
  linkStatus: linkEnum("link_status").notNull().default("unknown"),
  linkCheckedAt: timestamp("link_checked_at", { withTimezone: true }),
  viewCount: integer("view_count").notNull().default(0),
  saveCount: integer("save_count").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  index("opp_status_deadline_idx").on(t.status, t.deadline),
  index("opp_type_deadline_idx").on(t.type, t.deadline),
  uniqueIndex("opp_slug_idx").on(t.slug),
]);

// ── milestones (timeline per item) ───────────────────────────────────────
export const milestones = pgTable("milestones", {
  id: uuid("id").primaryKey().defaultRandom(),
  opportunityId: uuid("opportunity_id").notNull()
    .references(() => opportunities.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  date: date("date").notNull(),
  kind: text("kind").notNull(), // open | close | announce | event
  sort: integer("sort").notNull().default(0),
});

// ── topics (taksonomi) ───────────────────────────────────────────────────
export const topics = pgTable("topics", {
  slug: text("slug").primaryKey(),
  name: text("name").notNull(),
  kind: text("kind").notNull(), // lomba | beasiswa | both
  description: text("description"),
});

// ── sources (sumber data + adapter) ──────────────────────────────────────
export const sources = pgTable("sources", {
  id: text("id").primaryKey(), // "lpdp", "daad"
  name: text("name").notNull(),
  url: text("url").notNull(),
  adapter: text("adapter").notNull(), // generic-list | jsonld | manual
  selector: text("selector"),
  country: text("country"),
  kind: text("kind").notNull(), // lomba | beasiswa
  enabled: boolean("enabled").notNull().default(true),
  lastRunAt: timestamp("last_run_at", { withTimezone: true }),
  lastRunOk: boolean("last_run_ok"),
  lastRunNote: text("last_run_note"),
});

// ── source_items (review queue hasil watcher) ────────────────────────────
export const sourceItems = pgTable("source_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourceId: text("source_id").notNull().references(() => sources.id),
  url: text("url").notNull(),
  urlHash: text("url_hash").notNull().unique(),
  rawTitle: text("raw_title"),
  rawExcerpt: text("raw_excerpt"),
  extracted: jsonb("extracted"),
  state: text("state").notNull().default("new"), // new | ignored | imported
  opportunityId: uuid("opportunity_id").references(() => opportunities.id),
  fetchedAt: timestamp("fetched_at", { withTimezone: true }).notNull().defaultNow(),
});

// ── reports (laporan info salah/usang dari pengunjung) ───────────────────
export const reports = pgTable("reports", {
  id: uuid("id").primaryKey().defaultRandom(),
  opportunityId: uuid("opportunity_id")
    .references(() => opportunities.id, { onDelete: "set null" }),
  message: text("message").notNull(),
  contact: text("contact"),
  state: text("state").notNull().default("open"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ── subscribers (newsletter, fase lanjut) ────────────────────────────────
export const subscribers = pgTable("subscribers", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  levels: levelEnum("levels").array().notNull().default([]),
  types: oppType("types").array().notNull().default([]),
  confirmed: boolean("confirmed").notNull().default(false),
  token: text("token").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ── cron_runs (log status cron) ──────────────────────────────────────────
export const cronRuns = pgTable("cron_runs", {
  id: uuid("id").primaryKey().defaultRandom(),
  ranAt: timestamp("ran_at", { withTimezone: true }).notNull().defaultNow(),
  newItems: integer("new_items").notNull().default(0),
  brokenLinks: integer("broken_links").notNull().default(0),
  archived: integer("archived").notNull().default(0),
  stale: integer("stale").notNull().default(0),
  digestSent: boolean("digest_sent").notNull().default(false),
  note: text("note"),
});

export type Opportunity = typeof opportunities.$inferSelect;
export type NewOpportunity = typeof opportunities.$inferInsert;
