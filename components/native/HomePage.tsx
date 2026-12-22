// The home page, from the approved first-screen comp: one compact headline
// over the codes board (the site's tool), then the page's sections in the
// approved order — how to redeem, about the game with its fan plates, FAQ,
// and the closing band back at the tool. Every word of copy comes from
// content/home.json; the chrome, stamp, chips and plate captions come from
// lib/ui-strings by key.
import { Fragment, type ReactNode } from "react";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import CodesBoard, { type BoardRow } from "./CodesBoard";
import { linkify } from "./linkify";
import { CorridorPlate } from "./plates";
import { formatMessage, uiStringsFor, type UiStrings } from "../../lib/ui-strings";
import type { PageProps } from "./types";

type Cta = { label: string; href: string; primary?: boolean };
type HomeSection = {
  id: string;
  title?: string;
  body?: string;
  items?: { title: string; body: string }[];
  steps?: { title: string; body: string }[];
  table?: {
    caption: string;
    columns: string[];
    lastCheckedAt: string;
    rows: { status?: string; cells: string[] }[];
  };
};
type FaqItem = { question: string; answer: string };
type HomeContent = { h1?: string; heroText: string; ctas: Cta[]; sections: HomeSection[]; faq: FaqItem[] };

const UI_TOKENS = ["Survive a Psycho", "Store", "Redeem"];

function longDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso + "T00:00:00Z"));
}

/** Step titles name in-game UI; those words get the .ui treatment the comp drew. */
function withUiTokens(text: string): ReactNode {
  const pattern = new RegExp(`(${UI_TOKENS.join("|")})`, "g");
  return text.split(pattern).map((part, i) =>
    UI_TOKENS.includes(part) ? (
      <span className="ui" key={i}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** The hero lede renders its three status words as the stamps they name. */
function withStatusChips(text: string): ReactNode {
  const seen = new Set<string>();
  return text.split(/(\b(?:Working|Expired|Unconfirmed)\b)/).map((word, i) => {
    if (/^(Working|Expired|Unconfirmed)$/.test(word) && !seen.has(word)) {
      seen.add(word);
      const cls = word === "Working" ? "working" : word === "Expired" ? "expired" : "unconfirmed";
      return (
        <span className={"chip " + cls} key={i}>
          {word}
        </span>
      );
    }
    return <Fragment key={i}>{word}</Fragment>;
  });
}

export default function HomePage({ route, content, config }: PageProps) {
  const t = uiStringsFor(config.language);
  const c = content as unknown as HomeContent;

  const tool = c.sections.find((s) => s.table);
  const how = c.sections.find((s) => s.id === "how-to-redeem");
  const about = c.sections.find((s) => s.id === "about-game");
  const faqSection = c.sections.find((s) => s.id === "faq");
  if (!tool?.table || !how || !about || !faqSection) return null;

  const stampDate = longDate(tool.table.lastCheckedAt);
  // The approved copy stores each row's status as its third cell; accept a
  // status field too if a later shape adds one, and normalise to lowercase so
  // the board's tabs, counts and chips always match the table.
  const rows: BoardRow[] = tool.table.rows.map((r) => ({
    code: r.cells[0],
    reward: r.cells[1] ?? "—",
    status: (r.status ?? String(r.cells[2] ?? "unconfirmed")).toLowerCase(),
  }));

  // Visual anchor for the redeem section: the top working code, drawn in code.
  const topReward = rows.find((r) => r.status === "working");

  const primary = c.ctas[0]
    ? { ...c.ctas[0], href: c.ctas[0].href === route.path ? "#codes" : c.ctas[0].href }
    : null;
  const secondary = c.ctas[1];
  const firstDot = c.heroText.indexOf(". ");
  const heroLead = firstDot > 0 ? c.heroText.slice(0, firstDot + 1) : c.heroText;
  const heroRest = firstDot > 0 ? c.heroText.slice(firstDot + 2) : "";

  return (
    <>
      <SiteHeader config={config} />
      <main id="main">
        <section className="ss-hero" id="codes">
          <div className="ss-hero-head">
            <h1>{c.h1 ?? t.homeH1}</h1>
          </div>
          <CodesBoard
            rows={rows}
            caption={tool.table.caption}
            stamp={formatMessage(t.checkedStamp, { date: stampDate })}
            note={t.tableNote}
            t={t}
          />
          <div className="ss-hero-intro">
            <p>
              <strong>{heroLead}</strong> {withStatusChips(heroRest)}
            </p>
            <div className="cta-row">
              {primary && (
                <a className="ss-primary" href={primary.href}>
                  {primary.label}
                </a>
              )}
              {secondary && (
                <a className="ss-secondary" href={secondary.href}>
                  {secondary.label}
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="ss-section" id="how-to-redeem">
          <h2>{how.title}</h2>
          <p className="ss-lede">{how.body}</p>
          {/* The redeem strip is the eye's anchor in this stretch: the top
              working code, shown as the game hands it out — the code box and
              its stamped reward, drawn in code, no screenshot. */}
          {topReward && (
            <div className="redeem-demo" role="img" aria-label={`${topReward.code} redeemed in Survive a Psycho: ${topReward.reward}`}>
              <span className="redeem-demo-game ui">Survive a Psycho</span>
              <span className="redeem-demo-box">
                <span className="redeem-demo-prompt">Enter code</span>
                <code>{topReward.code}</code>
              </span>
              <span className="chip working">{topReward.reward}</span>
            </div>
          )}
          <div className="ss-cols">
            <ol className="steps">
              {(how.steps ?? []).map((step) => (
                <li key={step.title}>
                  <h3>{withUiTokens(step.title)}</h3>
                  <p>{linkify(step.body)}</p>
                </li>
              ))}
            </ol>
            <div>
              {(tool.items ?? []).map((item) => (
                <div className="callout" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{linkify(item.body)}</p>
                </div>
              ))}
              <div className="callout">
                <h3>{tool.title}</h3>
                <p>{linkify(tool.body ?? "")}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="ss-section" id="about-game">
          <h2>{about.title}</h2>
          <p className="ss-lede">{about.body}</p>
          <div className="ss-cols">
            <figure className="plate">
              <CorridorPlate alt={t.plateAlt} />
              <figcaption>{t.plateCaption}</figcaption>
            </figure>
            <div>
              {(about.items ?? []).map((item) => (
                <div className="callout" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{linkify(item.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ss-section" id="faq">
          <h2>{faqSection.title}</h2>
          <p className="ss-lede">{faqSection.body}</p>
          <div className="ss-faq">
            {c.faq.map((item, i) => (
              <details key={item.question} open={i === 0}>
                <summary>{item.question}</summary>
                <p>{linkify(item.answer)}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ss-closing ss-band">
          <h2>{t.closingTitle}</h2>
          <p>{t.closingBody}</p>
          {primary && (
            <a className="ss-primary" href={primary.href}>
              {primary.label}
            </a>
          )}
        </section>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
