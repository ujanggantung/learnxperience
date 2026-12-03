import type { Opportunity } from "@/lib/db/schema";

/** Escape teks sesuai RFC 5545. */
export function icsEscape(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Lipat baris > 75 oktet (continuation dengan spasi). */
function fold(line: string): string {
  if (line.length <= 73) return line;
  const parts: string[] = [];
  let rest = line;
  parts.push(rest.slice(0, 73));
  rest = rest.slice(73);
  while (rest.length > 0) {
    parts.push(" " + rest.slice(0, 72));
    rest = rest.slice(72);
  }
  return parts.join("\r\n");
}

function plusOneDay(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

export function buildIcs(items: Opportunity[], siteUrl: string, calendarName = "Learn Xperience"): string {
  const now = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Learn Xperience//Lomba & Beasiswa//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${icsEscape(calendarName)}`,
    "X-WR-TIMEZONE:Asia/Jakarta",
  ];

  for (const opp of items) {
    if (!opp.deadline) continue;
    const url = `${siteUrl}/${opp.type}/${opp.slug}`;
    const start = opp.deadline.replace(/-/g, "");
    const desc = `${opp.summary}\n\nSumber: ${opp.sourceUrl}\nInfo: ${url}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${opp.slug}@learnxperience`,
      `DTSTAMP:${now}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${plusOneDay(opp.deadline)}`,
      `SUMMARY:${icsEscape(`[${opp.type === "lomba" ? "Lomba" : "Beasiswa"}] ${opp.title}`)}`,
      `DESCRIPTION:${icsEscape(desc)}`,
      `URL:${url}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:Deadline pendaftaran 3 hari lagi",
      "TRIGGER:-P3D",
      "END:VALARM",
      "END:VEVENT",
    );
  }

  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
