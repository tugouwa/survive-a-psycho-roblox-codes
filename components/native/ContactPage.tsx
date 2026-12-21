// The contact page: the way to reach the owner sits where the eye lands, as a
// real, working form; what to write about and what the site cannot help with
// follow below, from content/contact.json.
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
  heroText: string;
  sections: ContactSection[];
};

export default function ContactPage({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as ContactContent;
  const write = c.sections.find((s) => s.id === "what-to-write");
  const cannot = c.sections.find((s) => s.id === "what-we-cannot-help");

  return (
    <>
      <SiteHeader config={config} current={route.path} />
      <main id="main">
        <section className="ss-hero">
          <h1>{c.h1 ?? t.navContact}</h1>
          <p className="ss-lede">{c.heroText}</p>
        </section>
        <section className="ss-section tight" id="write-to-us">
          <h2>{t.formTitle}</h2>
          <ContactForm t={t} />
        </section>
        {write && (
          <section className="ss-section" id="what-to-write">
            <h2>{write.title}</h2>
            <div className="ss-cols single">
              <div>
                {(write.items ?? []).map((item) => (
                  <div className="callout" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{linkify(item.body)}</p>
                  </div>
                ))}
              </div>
              {cannot && (
                <div id={cannot.id}>
                  <h3>{cannot.title}</h3>
                  <p className="ss-lede" style={{ marginTop: 14 }}>
                    {linkify(cannot.body ?? "")}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      <SiteFooter config={config} current={route.path} />
    </>
  );
}
