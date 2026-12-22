// The site's words, by key. Every sentence this site's own code writes for a
// visitor — chrome labels, tool states, form words, aria-labels, captions —
// comes from here; approved page copy lives in content/*.json. The site is
// English-only, so every language resolves to the one string table.
const en = {
  // Chrome
  skipToContent: "Skip to content",
  navLabel: "Main navigation",
  brandShort: "Survive a Psycho Codes",
  navContact: "Contact",
  footerNavLabel: "Footer",
  // Codes board (the home tool)
  searchLabel: "Search codes",
  searchPlaceholder: "Search a code or reward…",
  colCode: "Code",
  colReward: "Reward",
  colStatus: "Status",
  filterLabel: "Show codes",
  moreOptions: "More options",
  boardLabel: "Survive a Psycho codes board",
  homeH1: "Survive a Psycho Codes",
  tabAll: "All",
  tabWorking: "Working",
  tabExpired: "Expired",
  tabCount: "{label} {count}",
  copyLabel: "Copy",
  copiedLabel: "Copied",
  copiedAnnounce: "{code} copied to the clipboard.",
  resultsAnnounce: "{visible} of {total} codes shown.",
  noMatch: "No code matches that.",
  showAllCodes: "Show all codes",
  caseNote: "Codes are case-sensitive — copy them exactly.",
  tableNote: "Codes are case-sensitive. Each one works once per account. Dead codes stay listed so you can tell expired from a typo.",
  checkedStamp: "Checked {date}",
  statusWorking: "Working",
  statusExpired: "Expired",
  statusUnconfirmed: "Unconfirmed",
  // Home page drawn plates (fan art, not game art)
  plateAlt: "Fan-made plate of a dark survival round: long coral light beams cutting through a dark corridor, drawn in the site's stamp style",
  plateCaption: "Fan-made plate, not game art. Inside the round: the Psycho's hunting beam sweeps for the survivors, who hide or fight back until the timer runs out.",
  closingTitle: "Ready for your free spins?",
  closingBody: "Pick a code marked Working, copy it, and paste it in the game's Store — the whole loop takes under a minute.",
  // Contact form (the contact-message tool)
  formTitle: "Write to the owner",
  kindLabel: "What is this about?",
  kindBroken: "A broken code",
  kindCorrection: "A correction or a new-code tip",
  kindPrivacy: "A privacy request",
  emailLabel: "Your email (if you want a reply)",
  emailPlaceholder: "you@example.com",
  messageLabel: "Your message",
  messagePlaceholder: "Which code failed, what the table marked it as, what the game told you…",
  sendLabel: "Send message",
  sendingLabel: "Sending…",
  sentOk: "Thanks — your message is in. The owner reads every message and answers by email when one is left.",
  sentFail: "That did not go through. Check your connection and try again.",
  errEmail: "That email does not look complete — check it or leave the field empty.",
  errMessage: "Write a few words about the issue: which code, what the table marked it as.",
  // Legal pages
  lastUpdated: "Last updated {date}",
};

export type UiStrings = typeof en;

export function uiStringsFor(_language?: string): UiStrings {
  return en;
}

/** "Checked {date}" + { date: "December 21, 2026" } → "Checked December 21, 2026". */
export function formatMessage(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in vars ? String(vars[key]) : whole));
}
