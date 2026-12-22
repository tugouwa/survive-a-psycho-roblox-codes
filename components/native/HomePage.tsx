// / — Survive A Psycho Roblox Codes: the codes ledger. The board is the
// first screen (stamped, searchable, one row per code with Copy); the
// sections below answer the visitor's questions in the content's own order.
// Sections render by shape in array order, never by id, so the owner can
// reorder them from the Studio without touching code.
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import CodesBoard, { type BoardRow } from "./CodesBoard";
import { linkify } from "./linkify";
import { longDate } from "../../lib/dates";
import { formatMessage, uiStringsFor } from "../../lib/ui-strings";
import type { PageProps } from "./types";

type HomeItem = { title: string; body: string };
type HomeSection = {
  id: string;
  title: string;
  body?: string;
  items?: HomeItem[];
  steps?: HomeItem[];
  table?: {
    caption: string;
    columns: string[];
    rows: { cells: string[]; status?: string }[];
    lastCheckedAt?: string;
  };
};
type HomeContent = {
  h1?: string;
  heroText: string;
  ctas?: { label: string; href: string; primary?: boolean }[];
  sections: HomeSection[];
  faq?: { question: string; answer: string }[];
};

/** The hero copy's first sentence leads; the rest sits under it, smaller. */
function splitLead(text: string): [string, string] {
  const i = text.indexOf(". ");
  return i === -1 ? [text, ""] : [text.slice(0, i + 1), text.slice(i + 2)];
}

const STAMP_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-22" → "Dec 22, 2026" for the plate's stamp face. */
function stampDate(iso?: string): string {
  const m = iso ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso) : null;
  return m ? `${STAMP_MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : "";
}

/**
 * The check-ritual plate: the page's one drawn moment, fan artwork rendered in
 * code from the site's own promise — a date stamp, a dashed status chip and a
 * tallied check line on a deep plum ground. Flat fills, the palette's own
 * tokens, no game art.
 */
function StampPlate({ date, alt }: { date: string; alt: string }) {
  return (
    <svg viewBox="0 0 360 210" className="plate-svg" role="img" aria-label={alt}>
      <rect x="1" y="1" width="358" height="208" rx="12" fill="var(--surface-alt)" stroke="var(--line)" strokeWidth="1.5" />
      <g transform="translate(34 22) rotate(-5)">
        <rect x="0" y="0" width="172" height="64" rx="10" fill="none" stroke="var(--accent)" strokeWidth="3" />
        <text x="86" y="24" textAnchor="middle" fill="var(--accent)" fontFamily="var(--heading)" fontSize="12" letterSpacing="4">CHECKED</text>
        <text x="86" y="50" textAnchor="middle" fill="var(--accent)" fontFamily="var(--heading)" fontSize="24" letterSpacing="1">{date}</text>
      </g>
      <g transform="translate(222 104)">
        <rect x="0" y="0" width="112" height="34" rx="8" fill="none" stroke="var(--working)" strokeWidth="2.5" strokeDasharray="7 5" />
        <text x="56" y="23" textAnchor="middle" fill="var(--working)" fontFamily="var(--heading)" fontSize="14" letterSpacing="2">WORKING</text>
      </g>
      <g transform="translate(40 126)" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round">
        <line x1="0" y1="0" x2="0" y2="44" />
        <line x1="16" y1="0" x2="16" y2="44" />
        <line x1="32" y1="0" x2="32" y2="44" />
        <line x1="48" y1="0" x2="48" y2="44" />
        <line x1="-8" y1="38" x2="56" y2="6" />
        <line x1="76" y1="0" x2="76" y2="44" />
        <line x1="92" y1="0" x2="92" y2="44" />
      </g>
    </svg>
  );
}

export default function HomePage({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as HomeContent;
  const tableSection = c.sections.find((s) => s.table);
  // The plate stays with the last plain section that renders single (positional,
  // never by section id) so appender sections cannot move or drop it.
  const plainSections = c.sections.filter((s) => !s.table && !s.steps);
  const plateId = [...plainSections]
    .reverse()
    .find((s) => (s.items?.length ?? 0) === 1)?.id;
  const rows: BoardRow[] = (tableSection?.table?.rows ?? []).map((r) => ({
    code: r.cells[0] ?? "",
    reward: r.cells[1] ?? "",
    status: (r.status ?? String(r.cells[2] ?? "unconfirmed")).toLowerCase(),
    lastChecked: r.cells[3] ?? "",
  }));
  const table = tableSection?.table;
  const [lead, rest] = splitLead(c.heroText);
  const primary = c.ctas?.find((cta) => cta.primary) ?? c.ctas?.[0];
  const secondary = c.ctas?.find((cta) => cta !== primary);

  const itemsBlocks = (items: HomeItem[] | undefined) =>
    (items ?? []).map((item) => (
      <div className="ss-flow" key={item.title}>
        <h3>{item.title}</h3>
        <p>{linkify(item.body)}</p>
      </div>
    ));

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-hero" id="codes" aria-label={t.boardLabel}>
          <div className="ss-hero-head">
            <h1>{c.h1 ?? t.homeH1}</h1>
          </div>
          <div className="ss-hero-tool">
            <CodesBoard
              rows={rows}
              caption={table?.caption ?? ""}
              stamp={formatMessage(t.checkedStamp, { date: longDate(table?.lastCheckedAt) })}
              note={t.tableNote}
              t={t}
            />
          </div>
          <div className="ss-hero-intro">
            <p className="ss-lead">{lead}</p>
            {rest ? <p className="ss-small ss-muted">{rest}</p> : null}
            {primary || secondary ? (
              <div className="cta-row">
                {primary ? (
                  <a className="ss-primary" href={primary.href}>
                    {primary.label}
                  </a>
                ) : null}
                {secondary ? (
                  <a className="ss-secondary" href={secondary.href}>
                    {secondary.label}
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>

        {c.sections.map((section) => {
          // Additional table sections render their own board inline; the hero
          // board keeps reading the first table section (the working list).
          if (section.table && section.id !== tableSection?.id) {
            const tb = section.table;
            return (
              <section className="ss-section" key={section.id} id={section.id}>
                <div className="ss-container">
                  <div className="ss-head">
                    <h2>{section.title}</h2>
                  </div>
                  {section.body ? (
                    <div className="ss-flow">
                      <p>{linkify(section.body)}</p>
                    </div>
                  ) : null}
                  {itemsBlocks(section.items)}
                  <div className="ss-scroll">
                    <table className="ss-table">
                      <caption>{tb.caption}</caption>
                      <thead>
                        <tr>
                          {tb.columns.map((col) => (
                            <th scope="col" key={col}>
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tb.rows.map((row) => (
                          <tr className="row" key={row.cells[0]}>
                            {row.cells.map((cell, i) => (
                              <td key={i} data-label={tb.columns[i] ?? ""}>
                                {linkify(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {tb.lastCheckedAt ? (
                    <p className="ss-small ss-muted">
                      {linkify(tb.lastCheckedAt)}
                    </p>
                  ) : null}
                </div>
              </section>
            );
          }
          if (section.table) {
            // The table itself is the board above; this section carries the
            // approved prose that explains the list, in the content's order.
            return (
              <section className="ss-section" key={section.id} id={section.id}>
                <div className="ss-container">
                  <div className="ss-body" data-aside>
                    <div className="ss-flow">
                      <div className="ss-head">
                        <h2>{section.title}</h2>
                      </div>
                      {section.body ? <p>{linkify(section.body)}</p> : null}
                    </div>
                    <aside className="ss-flow">{itemsBlocks(section.items)}</aside>
                  </div>
                </div>
              </section>
            );
          }
          if (section.steps) {
            return (
              <section className="ss-section" key={section.id} id={section.id}>
                <div className="ss-container">
                  <div className="ss-head">
                    <h2>{section.title}</h2>
                  </div>
                  {section.body ? (
                    <div className="ss-flow">
                      <p>{linkify(section.body)}</p>
                    </div>
                  ) : null}
                  <ol className="steps">
                    {section.steps.map((step) => (
                      <li className="step-card" key={step.title}>
                        <h3>{step.title}</h3>
                        <p>{linkify(step.body)}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            );
          }
          const single = (section.items?.length ?? 0) === 1;
          return (
            <section className="ss-section" key={section.id} id={section.id}>
              <div className="ss-container">
                {single ? (
                  <div className="ss-body" data-aside>
                    <div className="ss-flow">
                      <div className="ss-head">
                        <h2>{section.title}</h2>
                      </div>
                      {section.body ? <p>{linkify(section.body)}</p> : null}
                    </div>
                    {/* The last plain single-item section's aside carries the
                        page's one drawn moment — the ritual stamp and fan
                        plate (plateId above). */}
                    <aside className="ss-flow">
                      {section.id === plateId ? (
                        <p className="stamp">{t.asideStamp}</p>
                      ) : null}
                      {itemsBlocks(section.items)}
                      {section.id === plateId ? (
                        <figure className="plate-figure">
                          <StampPlate date={stampDate(table?.lastCheckedAt)} alt={t.plateAlt} />
                          <figcaption>{t.plateCaption}</figcaption>
                        </figure>
                      ) : null}
                    </aside>
                  </div>
                ) : (
                  <>
                    <div className="ss-head">
                      <h2>{section.title}</h2>
                    </div>
                    {section.body ? (
                      <div className="ss-flow">
                        <p>{linkify(section.body)}</p>
                      </div>
                    ) : null}
                    {itemsBlocks(section.items)}
                  </>
                )}
              </div>
            </section>
          );
        })}

        {c.faq && c.faq.length > 0 ? (
          <section className="ss-section" id="questions">
            <div className="ss-container">
              <div className="ss-head">
                <h2>{t.faqTitle}</h2>
              </div>
              <div className="faq">
                {c.faq.map((qa, i) => (
                  <details key={qa.question} open={i === 0}>
                    <summary>{qa.question}</summary>
                    <p>{qa.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="ss-section ss-band ss-closing" id="get-a-code">
          <div className="ss-container">
            <div className="ss-flow">
              <h2>{t.closingTitle}</h2>
              <p>{t.closingBody}</p>
              <div className="ss-closing-action">
                <a className="ss-primary" href="#codes">
                  {t.closingCta}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
