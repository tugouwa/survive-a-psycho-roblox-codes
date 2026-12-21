// The site's chrome: the header (brand stamp + one short nav row) and the
// footer (config's groups + the smallprint), shared by every page of the
// site. Words come from lib/ui-strings by key; links, groups, the brand mark
// and the smallprint come from lib/site-config (the chrome contract:
// aria-current on the live link, config.brandLogo, config.footerGroups).
// SiteEvents is mounted here once so every page reports without its own line.
import type { SiteConfig } from "../../lib/site-config";
import { SiteEvents } from "../SiteEvents";
import { uiStringsFor } from "../../lib/ui-strings";

function liveHere(href: string, current: string) {
  return href === current ? { "aria-current": "page" as const } : {};
}

export function SiteHeader({ config, current = "/" }: { config: SiteConfig; current?: string }) {
  const t = uiStringsFor(config.language);
  const items = config.nav.map((item) => ({ ...item }));
  if (!items.some((item) => item.href === "/contact/")) items.push({ label: t.navContact, href: "/contact/" });
  return (
    <>
      <a className="skip-link" href="#main">{t.skipToContent}</a>
      <header className="ss-header">
        <div className="ss-header-row">
          <a className="ss-brand" href="/">
            <img src={config.brandLogo || undefined} alt="" width={34} height={34} className="ss-brand-mark" />
            <span className="ss-brand-name">{t.brandShort}</span>
          </a>
          <nav className="ss-nav" aria-label={t.navLabel}>
            {items.map((item) => (
              <a key={item.href} href={item.href} {...liveHere(item.href, current)}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ config, current = "" }: { config: SiteConfig; current?: string }) {
  const t = uiStringsFor(config.language);
  return (
    <footer className="ss-footer">
      <div className="ss-footer-row">
        {(config.footerGroups ?? []).map((group) => (
          <div key={group.title} className="ss-footer-group">
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...liveHere(link.href, current)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="foot-note">{config.footerNote}</p>
      <SiteEvents />
    </footer>
  );
}
