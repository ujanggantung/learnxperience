import type { ReactNode } from "react";

/** Renderer markdown minimal & aman (tanpa dep): heading, list, bold, italic, link, paragraf. */
export function Markdown({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/);
  const nodes: ReactNode[] = [];

  blocks.forEach((block, bi) => {
    const lines = block.split("\n");

    if (lines.every((l) => /^\s*[-*]\s+/.test(l)) && lines.length > 0) {
      nodes.push(
        <ul key={`ul-${bi}`}>
          {lines.map((l, li) => (
            <li key={li}>{inline(l.replace(/^\s*[-*]\s+/, ""))}</li>
          ))}
        </ul>,
      );
      return;
    }
    if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l)) && lines.length > 0) {
      nodes.push(
        <ol key={`ol-${bi}`}>
          {lines.map((l, li) => (
            <li key={li}>{inline(l.replace(/^\s*\d+[.)]\s+/, ""))}</li>
          ))}
        </ol>,
      );
      return;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(lines[0]);
    if (h && lines.length === 1) {
      const level = h[1].length;
      const Tag = (level <= 2 ? "h2" : "h3") as "h2" | "h3";
      nodes.push(<Tag key={`h-${bi}`}>{inline(h[2])}</Tag>);
      return;
    }
    nodes.push(<p key={`p-${bi}`}>{inline(block)}</p>);
  });

  return <div className="prose-lx">{nodes}</div>;
}

function inline(text: string): ReactNode {
  // **bold**, *italic*, [teks](url) — escape aman karena React otomatis escape string.
  const parts: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;

  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={key++}>{m[1]}</strong>);
    else if (m[2]) parts.push(<em key={key++}>{m[2]}</em>);
    else if (m[3] && m[4])
      parts.push(
        <a key={key++} href={m[4]} target="_blank" rel="noopener noreferrer nofollow">
          {m[3]}
        </a>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
