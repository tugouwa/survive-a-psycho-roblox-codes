import type { SiteConfig } from "../../lib/site-config";

/** The props the platform's PageRenderer hands every registered page. */
export type PageProps = {
  route: { path: string };
  content: unknown;
  config: SiteConfig;
};
