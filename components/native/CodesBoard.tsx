"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "../../lib/shipsite-events";
import { formatMessage, type UiStrings } from "../../lib/ui-strings";

export type BoardRow = { code: string; reward: string; status: string; lastChecked?: string };

const STATUS_KEY: Record<string, keyof UiStrings> = {
  working: "statusWorking",
  expired: "statusExpired",
  unconfirmed: "statusUnconfirmed",
};

/**
 * The codes board: the home page's tool (capability codes-lookup, operation
 * dataset-query). Ships with the whole table preloaded; the search and the
 * status tabs filter it on the device, and Copy puts a code on the clipboard.
 * Idle state is the Working tab while working rows exist; with none yet (the
 * honest early state) it opens on All so the dated unconfirmed notice row
 * shows. A filter with no matches is the error state.
 */
export default function CodesBoard({ rows, caption, stamp, note, t }: {
  rows: BoardRow[];
  caption: string;
  stamp: string;
  note: string;
  t: UiStrings;
}) {
  const defaultTab = rows.some((r) => r.status === "working") ? "working" : "all";
  const [tab, setTab] = useState<"all" | "working" | "expired">(defaultTab);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [announce, setAnnounce] = useState("");
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const q = query.trim().toLowerCase();
  const counts = useMemo(
    () => ({
      all: rows.length,
      working: rows.filter((r) => r.status === "working").length,
      expired: rows.filter((r) => r.status === "expired").length,
    }),
    [rows],
  );

  const visible = useMemo(
    () =>
      rows.filter(
        (r) =>
          (tab === "all" || r.status === tab) &&
          (!q || (r.code + " " + r.reward).toLowerCase().includes(q)),
      ),
    [rows, tab, q],
  );

  // Codes are case-sensitive in the game: when a query matches only through a
  // case-insensitive fall, say so instead of letting the visitor paste a dead
  // form of the code.
  const strictVisible = q
    ? visible.filter((r) => (r.code + " " + r.reward).includes(query.trim())).length
    : visible.length;
  const showCaseNote = q !== "" && visible.length > 0 && strictVisible === 0;
  const acted = q !== "" || tab !== defaultTab;
  const state = visible.length === 0 && acted ? "error" : acted ? "success" : "idle";

  function reset() {
    setTab(defaultTab);
    setQuery("");
  }

  function legacyCopy(text: string): boolean {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function copy(code: string) {
    track("task_start");
    const done = () => {
      setCopied(code);
      setAnnounce(formatMessage(t.copiedAnnounce, { code }));
      track("task_complete");
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 1200);
    };
    const fail = () => {
      track("task_error", { reason: "clipboard" });
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done, () => {
        if (!legacyCopy(code)) fail();
        else done();
      });
    } else if (!legacyCopy(code)) {
      fail();
    } else {
      done();
    }
  }

  const statusLabel = (status: string) => {
    const key = STATUS_KEY[status] ?? "statusUnconfirmed";
    return t[key] as string;
  };

  return (
    <section
      className="ss-tool"
      data-capability="codes-lookup"
      data-operation="dataset-query"
      data-state={state}
      aria-label={t.boardLabel}
    >
      <div className="ss-tool-top">
        <span className="stamp">{stamp}</span>
        <div className="ss-search">
          <input
            id="q"
            type="search"
            placeholder={t.searchPlaceholder}
            aria-label={t.searchLabel}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="tabs" role="tablist" aria-label={t.filterLabel}>
        {(["all", "working", "expired"] as const).map((s) => (
          <button
            key={s}
            type="button"
            className="tab"
            data-s={s}
            role="tab"
            aria-selected={tab === s}
            aria-controls="codes-table"
            onClick={() => setTab(s)}
          >
            {s === "all" ? t.tabAll : s === "working" ? t.tabWorking : t.tabExpired}
            <span className="num">{counts[s]}</span>
          </button>
        ))}
      </div>
      <table className="ss-table codes" id="codes-table" data-tool-output="codes">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{t.colCode}</th>
            <th scope="col">{t.colReward}</th>
            <th scope="col">{t.colStatus}</th>
            <th scope="col">{t.colLastChecked}</th>
            <th scope="col">{t.copyLabel}</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((r) => (
            <tr key={r.code} className={"row" + (r.status === "expired" ? " expired" : "")} data-s={r.status}>
              <td className="code" data-label={t.colCode}>
                {r.status === "unconfirmed" ? (
                  <span className="notice-txt">{r.code}</span>
                ) : (
                  <span className="code-txt">{r.code}</span>
                )}
              </td>
              <td data-label={t.colReward}>{r.reward}</td>
              <td data-label={t.colStatus}>
                <span className={"chip " + r.status}>{statusLabel(r.status)}</span>
              </td>
              <td className="when" data-label={t.colLastChecked}>
                {r.lastChecked || "—"}
              </td>
              <td className="act" data-label={t.copyLabel}>
                {r.status === "working" ? (
                  <button
                    type="button"
                    className="copy-btn"
                    data-code={r.code}
                    data-copied={copied === r.code ? "1" : "0"}
                    onClick={() => copy(r.code)}
                  >
                    {copied === r.code ? t.copiedLabel : t.copyLabel}
                  </button>
                ) : (
                  <span className="none" aria-hidden="true">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {visible.length === 0 && (
        <p className="nomatch">
          {t.noMatch}{" "}
          <button type="button" className="link-btn" onClick={reset}>
            {t.showAllCodes}
          </button>
        </p>
      )}
      {showCaseNote && <p className="case-note">{t.caseNote}</p>}
      <p className="table-note">{note}</p>
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}
