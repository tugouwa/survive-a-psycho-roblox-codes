// The site's chrome: the header (brand stamp + nav, with the kit's drawer
// for narrow screens) and the footer (config's groups + the smallprint),
// shared by every page of the site. Words come from lib/ui-strings by key;
// links, groups, the brand mark and the smallprint come from lib/site-config
// (the chrome contract: aria-current on the live link, config.brandLogo,
// config.footerGroups). aria-current is derived here from usePathname, so it
// never depends on a page passing currentPath; the optional currentPath prop
// only overrides it (the platform's own pages may pass it).
// SiteEvents is mounted here once so every page reports without its own line.
"use client";

import { usePathname } from "next/navigation";
import type { SiteConfig } from "../../lib/site-config";
import { SiteEvents } from "../SiteEvents";
import { uiStringsFor } from "../../lib/ui-strings";

function normalizePath(path: string) {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

function liveHere(href: string, here: string) {
  return normalizePath(href) === normalizePath(here)
    ? { "aria-current": "page" as const }
    : {};
}

export function SiteHeader({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  const t = uiStringsFor(config.language);
  const pathname = usePathname();
  const here = currentPath ?? pathname ?? "/";
  const items = [
    ...config.nav,
    ...(config.navGroups ?? []).flatMap((group) => group.items),
  ];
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
          <nav className="ss-header-nav" aria-label={t.navLabel}>
            {items.map((item) => (
              <a key={item.href} href={item.href} {...liveHere(item.href, here)}>
                {item.label}
              </a>
            ))}
          </nav>
          <details className="ss-header-menu">
            <summary aria-label={t.navLabel}>{t.menuLabel}</summary>
            <div className="ss-header-drawer">
              {items.map((item) => (
                <a key={item.href} href={item.href} {...liveHere(item.href, here)}>
                  {item.label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  const t = uiStringsFor(config.language);
  const pathname = usePathname();
  const here = currentPath ?? pathname ?? "/";
  return (
    <footer className="ss-footer">
      <div className="ss-container">
        <div className="ss-footer-columns">
          {(config.footerGroups ?? []).map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} {...liveHere(link.href, here)}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="ss-footer-small">{config.footerNote}</p>
      </div>
      <SiteEvents />
    </footer>
  );
}
