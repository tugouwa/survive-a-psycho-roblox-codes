// /roblox-codes/survive-the-killer/ — the Survive the Killer codes guide,
// built in the same family as /survive-a-psycho-updates/: same header and
// footer, type, palette and section components. Sections render by shape in
// array order, never by id. Body copy splits on blank lines into paragraphs.
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { linkify } from "./linkify";
import { uiStringsFor } from "../../lib/ui-strings";
import type { PageProps } from "./types";

type GuideItem = { title: string; body: string };
type GuideSection = {
  id: string;
  title: string;
  body?: string;
  items?: GuideItem[];
};
type GuideContent = {
  h1?: string;
  heroText: string;
  ctas?: { label: string; href: string; primary?: boolean }[];
  sections: GuideSection[];
  faq?: { question: string; answer: string }[];
};

function paragraphs(body: string) {
  return body
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part, i) => <p key={i}>{linkify(part)}</p>);
}

export default function SurviveTheKillerCodesPage({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as GuideContent;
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
              {section.body ? <div className="ss-flow">{paragraphs(section.body)}</div> : null}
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
