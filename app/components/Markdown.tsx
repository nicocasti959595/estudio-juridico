import type { ReactNode } from "react";

function renderInline(text: string, keyBase: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      nodes.push(
        <strong key={`${keyBase}-b${i}`} className="font-semibold text-ink">
          {m[1]}
        </strong>
      );
    } else {
      nodes.push(
        <em key={`${keyBase}-i${i}`} className="italic text-ink/90">
          {m[2]}
        </em>
      );
    }
    last = m.index + m[0].length;
    i++;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function Markdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let key = 0;

  const flushList = () => {
    if (list.length === 0) return;
    const items = [...list];
    blocks.push(
      <ul
        key={`ul-${key++}`}
        className="my-5 space-y-2.5 border-l border-line/70 pl-5"
      >
        {items.map((it, idx) => (
          <li key={idx} className="text-muted leading-relaxed">
            {renderInline(it, `li-${key}-${idx}`)}
          </li>
        ))}
      </ul>
    );
    list = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line === "") {
      flushList();
      continue;
    }
    if (line.startsWith("## ")) {
      flushList();
      blocks.push(
        <h2
          key={`h-${key++}`}
          className="mt-10 font-display text-xl text-ink sm:text-2xl"
        >
          {renderInline(line.slice(3), `h-${key}`)}
        </h2>
      );
      continue;
    }
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      continue;
    }
    flushList();
    blocks.push(
      <p key={`p-${key++}`} className="mt-4 text-muted leading-relaxed">
        {renderInline(line, `p-${key}`)}
      </p>
    );
  }
  flushList();

  return <div className="text-[15px] sm:text-base">{blocks}</div>;
}
