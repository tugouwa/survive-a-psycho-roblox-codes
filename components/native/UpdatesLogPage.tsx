// /survive-a-psycho-updates/ — the update log: every change to the codes
// list, dated. The drawing: a compact hero, the dated log, how codes are
// checked, what codes give (with the one photo, credited), where new codes
// come from, then the questions and the way back to the list. Sections
// render by shape in array order, never by id.
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { linkify } from "./linkify";
import { longDate } from "../../lib/dates";
import { formatMessage, uiStringsFor } from "../../lib/ui-strings";
import type { PageProps } from "./types";

type LogItem = { title: string; body: string };
type LogTable = {
  caption: string;
  columns: string[];
  rows: { cells: string[] }[];
  lastCheckedAt?: string;
};
type LogSection = {
  id: string;
  title: string;
  body?: string;
  items?: LogItem[];
  steps?: LogItem[];
  image?: { src: string; alt: string; credit: string; sourceUrl: string };
  table?: LogTable;
};
type LogContent = {
  h1?: string;
  heroText: string;
  ctas?: { label: string; href: string; primary?: boolean }[];
  sections: LogSection[];
  faq?: { question: string; answer: string }[];
};

export default function UpdatesLogPage({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as LogContent;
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
              {section.image ? (
                <div className="ss-body" data-aside>
                  <div className="ss-flow">
                    <div className="ss-head">
                      <h2>{section.title}</h2>
                    </div>
                    {section.body ? <p>{linkify(section.body)}</p> : null}
                  </div>
                  <figure className="figure ss-flow">
                    <img src={section.image.src} alt={section.image.alt} loading="lazy" />
                    <figcaption>
                      Photo: <a href={section.image.sourceUrl}>{section.image.credit}</a>
                    </figcaption>
                  </figure>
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
                </>
              )}
              {section.table ? (
                <>
                  <div className="ss-scroll">
                    <table className="ss-table">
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
                        {section.table.rows.map((row) => (
                          <tr key={row.cells[0]}>
                            {row.cells.map((cell, i) => {
                              const col = section.table!.columns[i] ?? "";
                              return (
                                <td key={i} data-label={col} className={i === 0 ? "when" : undefined}>
                                  {cell}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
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
              {section.steps ? (
                <ol className="steps">
                  {section.steps.map((step) => (
                    <li className="step-card" key={step.title}>
                      <h3>{step.title}</h3>
                      <p>{linkify(step.body)}</p>
                    </li>
                  ))}
                </ol>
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
