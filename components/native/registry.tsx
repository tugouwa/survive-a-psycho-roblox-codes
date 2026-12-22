import type { ComponentType } from "react";

import type { Route, SiteConfig } from "../../lib/site-config";

import type { PageContent } from "../../lib/content";

import HomePage from "./HomePage";
import ContactPage from "./ContactPage";
import { CookiesPage } from "./LegalPage";
import { PrivacyPage } from "./LegalPage";
import CodesHubPage from "./CodesHubPage";
import UpdatesLogPage from "./UpdatesLogPage";
import SurviveTheKillerCodesPage from "./SurviveTheKillerCodesPage";
import { TermsPage } from "./LegalPage";

// AUTO-COMPOSED by the per-route native authoring pass — entries are
// merged per route from each accepted patch; hand edits are overwritten.
// An unregistered route renders the deterministic composition.

export type NativeRouteProps = {
  route: Route;
  content: PageContent;
  config: SiteConfig;
};

export const nativeRoutes: Record<string, ComponentType<NativeRouteProps>> = {
  "/": HomePage,
  "/contact/": ContactPage,
  "/cookies/": CookiesPage,
  "/privacy/": PrivacyPage,
  "/roblox-codes/": CodesHubPage,
  "/roblox-codes/survive-the-killer/": SurviveTheKillerCodesPage,
  "/survive-a-psycho-updates/": UpdatesLogPage,
  "/terms/": TermsPage,
};

