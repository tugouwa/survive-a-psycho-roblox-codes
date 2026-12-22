// /roblox-codes/ — the directory of Roblox horror game codes this site
// covers. The drawing: a compact hero, the games table with the notes
// beside it, the questions, and the closing link back to the working list.
// Sections render by shape in array order, never by id.
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { linkify } from "./linkify";
import { longDate } from "../../lib/dates";
import { formatMessage, uiStringsFor } from "../../lib/ui-strings";
import type { PageProps } from "./types";

type HubItem = { title: string; body: string };
type HubTable = {
  caption: string;
  columns: string[];
  rows: { cells: string[]; status?: string }[];
  lastCheckedAt?: string;
};
type HubSection = {
  id: string;
  title: string;
  body?: string;
  items?: HubItem[];
  table?: HubTable;
};
type HubContent = {
  h1?: string;
  heroText: string;
  ctas?: { label: string; href: string; primary?: boolean }[];
  sections: HubSection[];
  faq?: { question: string; answer: string }[];
};

const cap = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

export default function CodesHubPage({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as HubContent;
  const primary = c.ctas?.find((cta) => cta.primary) ?? c.ctas?.[0];
  const secondary = c.ctas?.find((cta) => cta !== primary);
  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-hero">
          <div className="ss-hero-head">
            <h1>{c.h1 ?? ""}</h1>
          </div>
          <div className="ss-hero-intro">
            <p className="ss-lead">{c.heroText}</p>
          </div>
        </section>

        {c.sections.map((section) => (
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
              {section.table ? (
                <>
                  <div className="ss-scroll">
                    <table className="ss-table codes">
                      <caption>{section.table.caption}</caption>
                      <thead>
                        <tr>
                          {section.table.columns.map((col) => (
                            <th scope="col" key={col}>
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => {
                          const status = (row.status ?? String(row.cells[2] ?? "")).toLowerCase();
                          return (
                            <tr key={row.cells[0]} data-s={status || undefined}>
                              {row.cells.map((cell, i) => {
                                const col = section.table!.columns[i] ?? "";
                                if (i === 2 && status) {
                                  return (
                                    <td key={i} data-label={col}>
                                      <span className={`chip ${status}`}>{cap(status)}</span>
                                    </td>
                                  );
                                }
                                return (
                                  <td key={i} data-label={col} className={col === "Last checked" ? "when" : undefined}>
                                    {cell}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  {section.table.lastCheckedAt ? (
                    <p className="ss-small ss-muted">
                      <time dateTime={section.table.lastCheckedAt}>
                        {formatMessage(t.checkedStamp, { date: longDate(section.table.lastCheckedAt) })}
                      </time>
                    </p>
                  ) : null}
                </>
              ) : null}
              {(section.items ?? []).map((item) => (
                <div className="ss-flow" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{linkify(item.body)}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {c.faq && c.faq.length > 0 ? (
          <section className="ss-section" id="faq">
            <div className="ss-container">
              <div className="ss-head">
                <h2>{t.faqTitle}</h2>
              </div>
              <div className="faq">
                {c.faq.map((qa) => (
                  <details key={qa.question}>
                    <summary>{qa.question}</summary>
                    <p>{qa.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="ss-section ss-band ss-closing">
          <div className="ss-container">
            <div className="ss-flow">
              <h2>{t.closingTitle}</h2>
              <p>{t.closingBody}</p>
              <div className="ss-closing-action">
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
            </div>
          </div>
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
