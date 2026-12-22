"use client";

// The owner's measurement tags, loaded by the live production build only.
// Renders nothing: the effect appends each configured tag's bootstrap to
// <head> once on mount. Analytics must never load in a preview or a local
// build — QA data, Cloudflare analytics and GA4 real-time views all count
// preview hits against the owner's reports, so the gate here (and in
// lib/shipsite-events.ts, which forwards aggregate events into the same
// gtag) is NEXT_PUBLIC_BUILD_ENV === "production".
//
// Every literal URL in this file is one of the five vendor bootstraps the
// platform sanctions; Plausible's src is read from lib/site-config.json
// (never written here) and only appended after an https: check.
//
// The reporting hosts these tags need are already allowlisted in the served
// CSP: worker.mjs keeps them beside whatever else the header names, and the
// postbuild manifest generator adds its hosts from the same sanctioned list
// (scripts/csp-script-hosts.mjs).

import { useEffect } from "react";
import { siteConfig } from "@/lib/site-config";

type MeasurementWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
};

export default function AnalyticsTags() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    const tags = siteConfig.analyticsTags;
    if (!tags) return;

    const w = window as MeasurementWindow;
    const append = (src: string, attrs: Record<string, string> = {}) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      for (const [name, value] of Object.entries(attrs)) script.setAttribute(name, value);
      document.head.appendChild(script);
    };

    // GA4: the gtag bootstrap, then the loader for the configured id.
    if (tags.ga4) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag() {
        w.dataLayer?.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", tags.ga4);
      append(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tags.ga4)}`);
    }

    // Microsoft Clarity.
    if (tags.clarity) {
      w.clarity =
        w.clarity ||
        function (...args: unknown[]) {
          const fn = w.clarity as unknown as { q?: unknown[] };
          fn.q = fn.q || [];
          fn.q.push(args);
        };
      append(`https://www.clarity.ms/tag/${encodeURIComponent(tags.clarity)}`);
    }

    // Google Tag Manager.
    if (tags.gtm) {
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      append(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tags.gtm)}`);
    }

    // Cloudflare Web Analytics beacon.
    if (tags.cloudflare) {
      append("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: tags.cloudflare }),
      });
    }

    // Plausible: src comes from the config; a non-https or unparseable value is skipped.
    if (tags.plausible?.src) {
      try {
        if (new URL(tags.plausible.src).protocol === "https:") {
          append(tags.plausible.src, tags.plausible.domain ? { "data-domain": tags.plausible.domain } : {});
        }
      } catch {
        // Invalid URL: skip the tag entirely.
      }
    }
  }, []);

  return null;
}
