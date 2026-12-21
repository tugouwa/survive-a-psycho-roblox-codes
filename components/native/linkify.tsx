import type { ReactNode } from "react";

const MD_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Render the approved copy's markdown-style links ([text](href)) as anchors;
 *  everything else stays plain text. External links open in a new tab. */
export function linkify(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  MD_LINK.lastIndex = 0;
  while ((match = MD_LINK.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const href = match[2];
    const external = /^https?:\/\//i.test(href);
    parts.push(
      <a key={`l${key++}`} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {match[1]}
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length === 1 && typeof parts[0] === "string" ? parts[0] : parts;
}
