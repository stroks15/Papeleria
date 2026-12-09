import type { ReactNode } from 'react';

type Props = { text: string };

// Renderizado ligero y seguro de un subconjunto de Markdown (encabezados,
// negritas, cursivas, codigo en linea, listas y saltos de linea) para las
// respuestas de la IA. No usa dangerouslySetInnerHTML: todo se construye
// con elementos de React, por lo que el texto nunca se interpreta como HTML.
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={`${keyPrefix}-${i}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      parts.push(<code key={`${keyPrefix}-${i}`} className="rounded bg-black/10 px-1">{token.slice(1, -1)}</code>);
    } else {
      parts.push(<em key={`${keyPrefix}-${i}`}>{token.slice(1, -1)}</em>);
    }
    last = m.index + token.length;
    i += 1;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function Markdown({ text }: Props) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let list: string[] | null = null;
  let ordered: string[] | null = null;
  let paragraph: string[] = [];

  const flushLists = (key: string) => {
    if (list) {
      const items = list;
      blocks.push(
        <ul key={`${key}-ul`} className="my-2 list-disc space-y-1 pl-5">
          {items.map((item, i) => (
            <li key={i}>{renderInline(item, `${key}-li${i}`)}</li>
          ))}
        </ul>,
      );
      list = null;
    }
    if (ordered) {
      const items = ordered;
      blocks.push(
        <ol key={`${key}-ol`} className="my-2 list-decimal space-y-1 pl-5">
          {items.map((item, i) => (
            <li key={i}>{renderInline(item, `${key}-oli${i}`)}</li>
          ))}
        </ol>,
      );
      ordered = null;
    }
  };

  const flushParagraph = (key: string) => {
    if (paragraph.length) {
      const linesInParagraph = paragraph;
      blocks.push(
        <p key={key} className="my-2 leading-6">
          {linesInParagraph.map((line, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {renderInline(line, `${key}-p${i}`)}
            </span>
          ))}
        </p>,
      );
      paragraph = [];
    }
  };

  lines.forEach((line, idx) => {
    const key = `b${idx}`;
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    const bullet = /^[-*•]\s+(.*)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line);
    if (heading) {
      flushParagraph(key);
      flushLists(key);
      const content = renderInline(heading[2], `${key}-h`);
      if (heading[1].length === 1) {
        blocks.push(<h3 key={key} className="mb-1 mt-3 text-base font-bold">{content}</h3>);
      } else {
        blocks.push(<h4 key={key} className="mb-1 mt-3 text-sm font-bold">{content}</h4>);
      }
    } else if (bullet) {
      flushParagraph(key);
      if (ordered) flushLists(key);
      if (!list) list = [];
      list.push(bullet[1]);
    } else if (numbered) {
      flushParagraph(key);
      if (list) flushLists(key);
      if (!ordered) ordered = [];
      ordered.push(numbered[1]);
    } else if (line.trim() === '') {
      flushParagraph(key);
      flushLists(key);
    } else {
      paragraph.push(line);
    }
  });
  flushParagraph('end');
  flushLists('end');
  return <div className="text-sm leading-6">{blocks}</div>;
}
