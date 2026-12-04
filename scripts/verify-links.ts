import "dotenv/config";
import fs from "node:fs";
import { eq, isNotNull } from "drizzle-orm";
import { db, opportunities } from "../lib/db";

type CheckResult = "ok" | "broken" | "unknown";

const BOT_UA = "LearnXperienceLinkChecker/1.0 (+https://learnxperience.vercel.app)";
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// Hosts that block non-browser UAs but serve fine in a real browser.
const BROWSER_UA_HOSTS = ["gatescambridge.org", "campuschina.org", "kompas.com"];

function uaFor(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (BROWSER_UA_HOSTS.some((h) => host === h || host.endsWith("." + h))) return BROWSER_UA;
  } catch {}
  return BOT_UA;
}

async function check(url: string): Promise<{ status: CheckResult; code?: number; note?: string }> {
  if (!url) return { status: "unknown", note: "no url" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  const ua = uaFor(url);
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": ua },
    });
    if (res.status === 405 || res.status === 403 || res.status === 410 || res.status === 412 || res.status === 501) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "user-agent": ua, range: "bytes=0-2048" },
      });
    }
    if (res.status >= 200 && res.status < 400) return { status: "ok", code: res.status };
    // Many official sites return 403/412/500 to non-browser UAs but serve fine in a real browser.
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
  // Status link SELALU ditulis ke DB — kalau hanya dengan flag, hasilnya hilang
  // setiap `db:reset` dan kolom linkStatus jadi "unknown" selamanya.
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
  const statusMap: Record<string, { status: CheckResult; checkedAt: string }> = {};

  for (const row of rows) {
    const target = row.sourceUrl || row.registrationUrl;
    if (!target) continue;
    const res = await check(target);
    if (res.status === "broken") broken.push(`${row.slug} — ${res.code} — ${target}`);

    await db
      .update(opportunities)
      .set({ linkStatus: res.status, linkCheckedAt: new Date() })
      .where(eq(opportunities.id, row.id));

    const icon = res.status === "ok" ? "OK " : res.status === "broken" ? "BAD" : "?? ";
    statusMap[row.slug] = { status: res.status, checkedAt: new Date().toISOString() };
    console.log(`${icon} ${row.slug} ${res.code ?? res.note ?? ""}`);
  }

  console.log(`\nDone. ${broken.length} broken link(s).`);

  // Simpan hasil ke file persisten supaya `db:reset` tidak menghapusnya.
  fs.writeFileSync("lib/seed/link-status.json", JSON.stringify(statusMap, null, 1));
  console.log("link-status.json ditulis.");

  if (broken.length) {
    console.log(broken.join("\n"));
    process.exit(1);
  }
}

main();
