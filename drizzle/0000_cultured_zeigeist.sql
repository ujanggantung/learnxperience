CREATE TYPE "public"."level" AS ENUM('sd', 'smp', 'sma', 'smk', 'd3', 's1', 's2', 's3', 'guru', 'umum');--> statement-breakpoint
CREATE TYPE "public"."link_status" AS ENUM('unknown', 'ok', 'broken');--> statement-breakpoint
CREATE TYPE "public"."mode" AS ENUM('online', 'offline', 'hybrid');--> statement-breakpoint
CREATE TYPE "public"."opp_type" AS ENUM('lomba', 'beasiswa');--> statement-breakpoint
CREATE TYPE "public"."scope" AS ENUM('nasional', 'internasional');--> statement-breakpoint
CREATE TYPE "public"."status" AS ENUM('draft', 'review', 'published', 'archived');--> statement-breakpoint
CREATE TABLE "cron_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"ran_at" timestamp with time zone DEFAULT now() NOT NULL,
	"new_items" integer DEFAULT 0 NOT NULL,
	"broken_links" integer DEFAULT 0 NOT NULL,
	"archived" integer DEFAULT 0 NOT NULL,
	"stale" integer DEFAULT 0 NOT NULL,
	"digest_sent" boolean DEFAULT false NOT NULL,
	"note" text
);
--> statement-breakpoint
CREATE TABLE "milestones" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"opportunity_id" uuid NOT NULL,
	"label" text NOT NULL,
	"date" date NOT NULL,
	"kind" text NOT NULL,
	"sort" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "opportunities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"type" "opp_type" NOT NULL,
	"title" text NOT NULL,
	"summary" text NOT NULL,
	"description_md" text NOT NULL,
	"organizer_name" text NOT NULL,
	"organizer_url" text,
	"levels" "level"[] NOT NULL,
	"scope" "scope" NOT NULL,
	"country" text DEFAULT 'Indonesia' NOT NULL,
	"city" text,
	"mode" "mode" DEFAULT 'online' NOT NULL,
	"topics" text[] DEFAULT '{}' NOT NULL,
	"deadline" date,
	"deadline_note" text,
	"opens_at" date,
	"event_start" date,
	"event_end" date,
	"prize_text" text,
	"prize_amount_idr" bigint,
	"is_free" boolean DEFAULT true NOT NULL,
	"fee_amount_idr" bigint,
	"funding_type" text,
	"benefits_md" text,
	"requirements_md" text,
	"eligibility" jsonb,
	"registration_url" text NOT NULL,
	"source_url" text NOT NULL,
	"contact_text" text,
	"language" text DEFAULT 'id',
	"status" "status" DEFAULT 'draft' NOT NULL,
	"featured" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"stale_after_days" integer DEFAULT 30 NOT NULL,
	"link_status" "link_status" DEFAULT 'unknown' NOT NULL,
	"link_checked_at" timestamp with time zone,
	"view_count" integer DEFAULT 0 NOT NULL,
	"save_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "opportunities_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"opportunity_id" uuid,
	"message" text NOT NULL,
	"contact" text,
	"state" text DEFAULT 'open' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "source_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_id" text NOT NULL,
	"url" text NOT NULL,
	"url_hash" text NOT NULL,
	"raw_title" text,
	"raw_excerpt" text,
	"extracted" jsonb,
	"state" text DEFAULT 'new' NOT NULL,
	"opportunity_id" uuid,
	"fetched_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "source_items_url_hash_unique" UNIQUE("url_hash")
);
--> statement-breakpoint
CREATE TABLE "sources" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"url" text NOT NULL,
	"adapter" text NOT NULL,
	"selector" text,
	"country" text,
	"kind" text NOT NULL,
	"enabled" boolean DEFAULT true NOT NULL,
	"last_run_at" timestamp with time zone,
	"last_run_ok" boolean,
	"last_run_note" text
);
--> statement-breakpoint
CREATE TABLE "subscribers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"levels" "level"[] DEFAULT '{}' NOT NULL,
	"types" "opp_type"[] DEFAULT '{}' NOT NULL,
	"confirmed" boolean DEFAULT false NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "subscribers_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "topics" (
	"slug" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"kind" text NOT NULL,
	"description" text
);
--> statement-breakpoint
ALTER TABLE "milestones" ADD CONSTRAINT "milestones_opportunity_id_opportunities_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."opportunities"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reports" ADD CONSTRAINT "reports_opportunity_id_opportunities_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."opportunities"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "source_items" ADD CONSTRAINT "source_items_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "source_items" ADD CONSTRAINT "source_items_opportunity_id_opportunities_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."opportunities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "opp_status_deadline_idx" ON "opportunities" USING btree ("status","deadline");--> statement-breakpoint
CREATE INDEX "opp_type_deadline_idx" ON "opportunities" USING btree ("type","deadline");--> statement-breakpoint
CREATE UNIQUE INDEX "opp_slug_idx" ON "opportunities" USING btree ("slug");