// The three legal documents. Each is its own registered page, but the design
// draws them the same way — a reading column under the shared chrome — so they
// share this document renderer: the h1, the hero line, the page's own updated
// stamp when its schema carries one, then every approved section in order,
// and the page's own calls to action at the end.
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { linkify } from "./linkify";
import { formatMessage, uiStringsFor } from "../../lib/ui-strings";
import type { PageProps } from "./types";

type LegalSection = {
  id: string;
  title: string;
  body?: string;
  items?: { title: string; body: string }[];
  steps?: { title: string; body: string }[];
};
type LegalContent = {
  h1?: string;
  heroText?: string;
  ctas?: { label: string; href: string; primary?: boolean }[];
  sections: LegalSection[];
  schema?: { dateModified?: string };
};

function Doc({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as LegalContent;
  const updated = c.schema?.dateModified
    ? formatMessage(t.lastUpdated, {
        date: new Intl.DateTimeFormat("en-US", {
          timeZone: "UTC",
          month: "long",
          day: "numeric",
          year: "numeric",
        }).format(new Date(c.schema.dateModified + "T00:00:00Z")),
      })
    : "";

  return (
    <>
      <SiteHeader config={config} current={route.path} />
      <main id="main">
        <article className="ss-section ss-doc">
          <h1>{c.h1 ?? ""}</h1>
          {updated && <p className="doc-meta">{updated}</p>}
          <p className="ss-lede">{c.heroText}</p>
          {c.sections.map((section) => (
            <section key={section.id}>
              <h2>{section.title}</h2>
              {section.body && <p>{linkify(section.body)}</p>}
              {(section.items ?? []).map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{linkify(item.body)}</p>
                </div>
              ))}
              {section.steps && (
                <ol className="steps">
                  {section.steps.map((step) => (
                    <li key={step.title}>
                      <h3>{step.title}</h3>
                      <p>{linkify(step.body)}</p>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
          {c.ctas && c.ctas.length > 0 && (
            <div className="cta-row">
              {c.ctas.map((cta) => (
                <a key={cta.href + cta.label} className={cta.primary ? "ss-primary" : "ss-secondary"} href={cta.href}>
                  {cta.label}
                </a>
              ))}
            </div>
          )}
        </article>
      </main>
      <SiteFooter config={config} current={route.path} />
    </>
  );
}

export function PrivacyPage(props: PageProps) {
  return <Doc {...props} />;
}

export function TermsPage(props: PageProps) {
  return <Doc {...props} />;
}

export function CookiesPage(props: PageProps) {
  return <Doc {...props} />;
}
