// /contact/ — the report desk. The drawing: a compact hero, then the form
// with its guidance on one side and what the site cannot help with on the
// other, and what to expect last. The three content sections render
// positionally in the content's own order, by shape.
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import ContactForm from "./ContactForm";
import { linkify } from "./linkify";
import { uiStringsFor } from "../../lib/ui-strings";
import type { PageProps } from "./types";

type ContactSection = {
  id: string;
  title: string;
  body?: string;
  items?: { title: string; body: string }[];
};
type ContactContent = {
  h1?: string;
  heroText?: string;
  ctas?: { label: string; href: string; primary?: boolean }[];
  sections: ContactSection[];
};

export default function ContactPage({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as ContactContent;
  const [guide, cannot, expect] = c.sections;
  const primary = c.ctas?.find((cta) => cta.primary) ?? c.ctas?.[0];
  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-hero">
          <div className="ss-hero-head">
            <h1>{c.h1 ?? ""}</h1>
          </div>
          {c.heroText ? (
            <div className="ss-hero-intro">
              <p className="ss-lead">{c.heroText}</p>
            </div>
          ) : null}
        </section>
        <section className="ss-section" id="contact-form">
          <div className="ss-container">
            <div className="ss-body" data-aside>
              <div className="ss-flow">
                {guide ? (
                  <>
                    <div className="ss-head">
                      <h2>{guide.title}</h2>
                    </div>
                    {guide.body ? <p>{linkify(guide.body)}</p> : null}
                    {(guide.items ?? []).map((item) => (
                      <div className="ss-flow" key={item.title}>
                        <h3>{item.title}</h3>
                        <p>{linkify(item.body)}</p>
                      </div>
                    ))}
                  </>
                ) : null}
                <div className="ss-form-card">
                  <ContactForm t={t} />
                </div>
              </div>
              {cannot ? (
                <aside className="ss-flow">
                  <div className="ss-head">
                    <h2>{cannot.title}</h2>
                  </div>
                  {cannot.body ? <p>{linkify(cannot.body)}</p> : null}
                </aside>
              ) : null}
            </div>
            {expect ? (
              <div className="ss-flow" id={expect.id}>
                <div className="ss-head">
                  <h2>{expect.title}</h2>
                </div>
                {expect.body ? <p>{linkify(expect.body)}</p> : null}
              </div>
            ) : null}
          </div>
        </section>
        {primary ? (
          <section className="ss-section ss-band ss-closing">
            <div className="ss-container">
              <div className="ss-closing-action">
                <a className="ss-primary" href={primary.href}>
                  {primary.label}
                </a>
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter config={config} />
    </>
  );
}
