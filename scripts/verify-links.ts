import "dotenv/config";
import { eq, isNotNull } from "drizzle-orm";
import { db, opportunities } from "../lib/db";

type CheckResult = "ok" | "broken" | "unknown";

async function check(url: string): Promise<{ status: CheckResult; code?: number; note?: string }> {
  if (!url) return { status: "unknown", note: "no url" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    // Some hosts reject HEAD; fall back to GET with a range request.
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "LearnXperienceLinkChecker/1.0 (+https://learnxperience.vercel.app)" },
    });
    if (res.status === 405 || res.status === 403 || res.status === 501) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "user-agent": "LearnXperienceLinkChecker/1.0 (+https://learnxperience.vercel.app)",
          range: "bytes=0-2048",
        },
      });
    }
    if (res.status >= 200 && res.status < 400) return { status: "ok", code: res.status };
    // Many official sites (campuschina.org, kompas.com, etc.) return 403/412/500 to
    // non-browser UAs but serve fine in a real browser. Treat as unknown, not broken.
    if (res.status === 403 || res.status === 412 || res.status === 429 || res.status === 500 || res.status === 501)
      return { status: "unknown", code: res.status };
    return { status: "broken", code: res.status };
  } catch (err) {
    return { status: "unknown", note: (err as Error).message.slice(0, 80) };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const onlyBroken = process.argv.includes("--update");
  const rows = await db
    .select({
      id: opportunities.id,
      slug: opportunities.slug,
      sourceUrl: opportunities.sourceUrl,
      registrationUrl: opportunities.registrationUrl,
    })
    .from(opportunities)
    .where(isNotNull(opportunities.sourceUrl));

  console.log(`Checking ${rows.length} items...\n`);
  const broken: string[] = [];

  for (const row of rows) {
    const target = row.sourceUrl || row.registrationUrl;
    if (!target) continue;
    const res = await check(target);
    if (res.status === "broken") broken.push(`${row.slug} — ${res.code} — ${target}`);

    if (onlyBroken) {
      await db
        .update(opportunities)
        .set({ linkStatus: res.status, linkCheckedAt: new Date() })
        .where(eq(opportunities.id, row.id));
    }
    const icon = res.status === "ok" ? "OK " : res.status === "broken" ? "BAD" : "?? ";
    console.log(`${icon} ${row.slug} ${res.code ?? res.note ?? ""}`);
  }

  console.log(`\nDone. ${broken.length} broken link(s).`);
  if (broken.length) {
    console.log(broken.join("\n"));
    process.exit(1);
  }
}

main();
