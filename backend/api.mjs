// The site's own backend: the contact inbox, the aggregate events store, and
// the six declared auth routes (backend contract). Served by worker.mjs ahead
// of asset delivery; everything under /api/ answers JSON (or a redirect for
// browser navigation), never a page body.

const KINDS = ["broken_code", "correction", "new_code_tip", "privacy"];
const CONTACT_LIMIT_PER_HOUR = 5;
const SESSION_TTL_MS = 14 * 24 * 3600 * 1000;
const OAUTH_STATE_TTL_MS = 600_000;
const BROWSER_COOKIE = "sp_oauth_browser";

function json(data, status = 200, extraHeaders = []) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  for (const [name, value] of extraHeaders) headers.append(name, value);
  return new Response(JSON.stringify(data), { status, headers });
}

function wantsHtml(request) {
  const accept = request.headers.get("Accept") || "";
  return accept.includes("text/html");
}

function readCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  for (const part of header.split(";")) {
    const at = part.indexOf("=");
    if (at > -1 && part.slice(0, at).trim() === name) return part.slice(at + 1).trim();
  }
  return "";
}

function sessionCookie(id) {
  return `sp_session=${id}; Path=/; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}; HttpOnly; Secure; SameSite=Lax`;
}

function clearedCookie(name) {
  return `${name}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}

function safeReturnTo(value) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  return value.slice(0, 200);
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function shortId(prefix) {
  return prefix + crypto.randomUUID().replace(/-/g, "").slice(0, 10);
}

/** Contact-row id in the owner inbox shape: "msg_" + 16 lowercase hex. */
function contactId() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return "msg_" + [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function signInReady(env) {
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

/** Local redirect for browser navigation on the auth surface. */
function browserRedirect(request, path, extraCookie) {
  const headers = new Headers({ Location: new URL(path, request.url).toString(), "Cache-Control": "no-store" });
  if (extraCookie) headers.append("Set-Cookie", extraCookie);
  return new Response(null, { status: 302, headers });
}

async function contact(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "invalid_request" }, 400); }
  const kind = typeof body?.kind === "string" ? body.kind : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 120) : "";
  const emailOk = email === "" || (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 200);
  if (!KINDS.includes(kind) || !message || message.length > 4000 || !emailOk) {
    return json({ error: "invalid_request" }, 400);
  }
  if (!env.DB) return json({ error: "store_unavailable" }, 500);
  try {
    const ipHash = (await sha256Hex((request.headers.get("CF-Connecting-IP") || "0.0.0.0") + "|sap-codes")).slice(0, 16);
    const recent = await env.DB
      .prepare("SELECT COUNT(*) AS n FROM shipsite_contact_rate WHERE ip_hash = ? AND created_at > ?")
      .bind(ipHash, Date.now() - 3600_000)
      .first();
    if ((recent?.n ?? 0) >= CONTACT_LIMIT_PER_HOUR) return json({ error: "rate_limited" }, 429);
    // Owner inbox shape: the owner's Studio inbox reads this table and only
    // understands rows of (id "msg_"+16hex, path, payload JSON with name,
    // email and message, ISO created_at) — a row in another shape never
    // reaches the inbox, so the messages table keeps exactly this shape and
    // the rate limit counts in its own shipsite_contact_rate table.
    let path = "";
    try { path = new URL(request.headers.get("Referer") || "").pathname.slice(0, 200); } catch {}
    if (!path || !path.startsWith("/")) {
      path = typeof body?.path === "string" && body.path.startsWith("/") ? body.path.slice(0, 200) : "/contact/";
    }
    const id = contactId();
    await env.DB
      .prepare("INSERT INTO shipsite_contact_messages (id, path, payload, created_at) VALUES (?, ?, ?, ?)")
      .bind(id, path, JSON.stringify({ name, email, message, kind }), new Date().toISOString())
      .run();
    await env.DB
      .prepare("INSERT INTO shipsite_contact_rate (ip_hash, created_at) VALUES (?, ?)")
      .bind(ipHash, Date.now())
      .run();
    return json({ ok: true, id });
  } catch (error) {
    console.error("contact_store_failed:", error?.message ?? error);
    return json({ error: "store_failed" }, 500);
  }
}

async function storeEvent(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "invalid_request" }, 400); }
  const name = typeof body?.name === "string" ? body.name : "";
  const path = typeof body?.path === "string" ? body.path.slice(0, 200) : "";
  const sid = typeof body?.sid === "string" ? body.sid.slice(0, 64) : "";
  const rawProps = body?.props && typeof body.props === "object" && !Array.isArray(body.props) ? body.props : {};
  if (!/^[a-z][a-z0-9_]{1,39}$/.test(name) || !path) return json({ error: "invalid_request" }, 400);
  const props = {};
  const entries = Object.entries(rawProps).slice(0, 24);
  // Aggregate events carry no identifiers: drop anything person-shaped even if sent.
  const dropKeys = ["sid", "attempt_id", "email", "user_id", "order_id", "session_id"];
  for (const [key, value] of entries) {
    if (dropKeys.includes(key)) continue;
    if (typeof value === "string" || typeof value === "boolean" || typeof value === "number") props[key] = value;
  }
  if (request.headers.has("x-shipsite-probe")) props.probe = true;
  if (env.DB) {
    try {
      await env.DB
        .prepare("INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(crypto.randomUUID(), name, path, JSON.stringify(props), Date.now(), sid)
        .run();
    } catch (error) {
      console.error("event_store_failed:", error?.message ?? error);
    }
  }
  return json({ ok: true });
}

async function authConfig(request, env) {
  return json({ sign_in_ready: signInReady(env) });
}

async function googleStart(request, env) {
  if (!signInReady(env) || !env.DB) {
    return wantsHtml(request)
      ? browserRedirect(request, "/?sign_in=google_auth_not_configured")
      : json({ error: "google_auth_not_configured" }, 409);
  }
  const url = new URL(request.url);
  const state = crypto.randomUUID().replace(/-/g, "");
  const returnTo = safeReturnTo(url.searchParams.get("returnTo"));
  // Each start binds its own state row to the browser proof cookie, so a
  // second start (a retry, another tab) never overwrites an earlier
  // attempt's proof. States expire after 10 minutes.
  const browser = readCookie(request, BROWSER_COOKIE) || crypto.randomUUID().replace(/-/g, "");
  try {
    await env.DB
      .prepare("INSERT INTO shipsite_oauth_states (state, browser, return_to, created_at) VALUES (?, ?, ?, ?)")
      .bind(state, browser, returnTo, Date.now())
      .run();
    await env.DB
      .prepare("DELETE FROM shipsite_oauth_states WHERE created_at <= ?")
      .bind(Date.now() - OAUTH_STATE_TTL_MS)
      .run();
  } catch (error) {
    console.error("oauth_state_store_failed:", error?.message ?? error);
    return wantsHtml(request)
      ? browserRedirect(request, "/?sign_in=google_auth_failed")
      : json({ error: "state_store_failed" }, 500);
  }
  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: new URL("/api/auth/google/callback", url).toString(),
    response_type: "code",
    scope: "openid email profile",
    state,
  });
  return browserRedirect(request, `https://accounts.google.com/o/oauth2/v2/auth?${params}`, `${BROWSER_COOKIE}=${browser}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`);
}

async function googleCallback(request, env) {
  if (!signInReady(env) || !env.DB) {
    return wantsHtml(request)
      ? browserRedirect(request, "/?sign_in=google_auth_not_configured")
      : json({ error: "google_auth_not_configured" }, 409);
  }
  const url = new URL(request.url);
  const code = url.searchParams.get("code") || "";
  const state = url.searchParams.get("state") || "";
  const browser = readCookie(request, BROWSER_COOKIE);
  // Both callback orders land here — the success order (code + state) and
  // Google's error order (?error=…&state=…) — and either way the presented
  // state is spent once: the first callback that names a live, unexpired
  // state bound to this browser proof consumes it atomically (DELETE
  // … RETURNING in one statement); a replay or a mismatched browser
  // consumes nothing.
  let returnTo = "";
  let consumed = false;
  try {
    const row = await env.DB
      .prepare("DELETE FROM shipsite_oauth_states WHERE state = ? AND browser = ? AND created_at > ? RETURNING return_to")
      .bind(state, browser, Date.now() - OAUTH_STATE_TTL_MS)
      .first();
    consumed = Boolean(row);
    returnTo = safeReturnTo(decodeURIComponent(String(row?.return_to ?? "")));
  } catch (error) {
    console.error("oauth_state_consume_failed:", error?.message ?? error);
  }
  if (!consumed || !code || !state) {
    return browserRedirect(request, "/?sign_in=google_auth_failed", clearedCookie(BROWSER_COOKIE));
  }
  let email = null;
  let sub = null;
  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: env.GOOGLE_CLIENT_ID,
        client_secret: env.GOOGLE_CLIENT_SECRET,
        redirect_uri: new URL("/api/auth/google/callback", url).toString(),
        grant_type: "authorization_code",
      }),
    });
    if (!tokenRes.ok) throw new Error(`token_status_${tokenRes.status}`);
    const tokens = await tokenRes.json();
    const infoRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(tokens.id_token ?? "")}`);
    if (!infoRes.ok) throw new Error(`tokeninfo_status_${infoRes.status}`);
    const info = await infoRes.json();
    if (info.aud !== env.GOOGLE_CLIENT_ID || !info.sub || !info.email) throw new Error("tokeninfo_rejected");
    sub = info.sub;
    email = info.email;
  } catch (error) {
    console.error("google_exchange_failed:", error?.message ?? error);
    return browserRedirect(request, "/?sign_in=google_auth_failed", clearedCookie("sp_oauth_state"));
  }
  const id = shortId("sess_");
  const now = Date.now();
  try {
    if (env.DB) {
      await env.DB
        .prepare("INSERT INTO shipsite_sessions (id, google_sub, email, created_at, expires_at) VALUES (?, ?, ?, ?, ?)")
        .bind(id, sub, email, now, now + SESSION_TTL_MS)
        .run();
    }
  } catch (error) {
    console.error("session_store_failed:", error?.message ?? error);
    return browserRedirect(request, "/?sign_in=google_auth_failed", clearedCookie("sp_oauth_state"));
  }
  return browserRedirect(request, returnTo, `${sessionCookie(id)}; ${clearedCookie(BROWSER_COOKIE)}`);
}

async function authMe(request, env) {
  const id = readCookie(request, "sp_session");
  if (id && env.DB) {
    try {
      const row = await env.DB
        .prepare("SELECT email FROM shipsite_sessions WHERE id = ? AND expires_at > ?")
        .bind(id, Date.now())
        .first();
      if (row) return json({ signed_in: true, email: row.email });
    } catch (error) {
      console.error("session_read_failed:", error?.message ?? error);
    }
  }
  return json({ signed_in: false, email: null });
}

async function authLogout(request, env) {
  const id = readCookie(request, "sp_session");
  if (id && env.DB) {
    try {
      await env.DB.prepare("DELETE FROM shipsite_sessions WHERE id = ?").bind(id).run();
    } catch { /* idempotent: logout succeeds even if the row is already gone */ }
  }
  if (wantsHtml(request)) {
    return new Response(null, {
      status: 303,
      headers: { Location: new URL("/", request.url).toString(), "Cache-Control": "no-store", "Set-Cookie": clearedCookie("sp_session") },
    });
  }
  return json({ ok: true }, 200, [["Set-Cookie", clearedCookie("sp_session")]]);
}

/** The declared API surface. Returns null for anything not under /api/. */
export async function handleApi(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (!path.startsWith("/api/") && path !== "/api") return null;
  const route = `${request.method} ${path.replace(/\/+$/, "") || "/"}`;
  switch (route) {
    case "POST /api/_site/contact": return contact(request, env);
    case "POST /api/_site/events": return storeEvent(request, env);
    case "GET /api/auth/config": return authConfig(request, env);
    case "GET /api/auth/google/start": return googleStart(request, env);
    case "GET /api/auth/google/callback": return googleCallback(request, env);
    case "GET /api/auth/me": return authMe(request, env);
    case "POST /api/auth/logout": return authLogout(request, env);
    default: return json({ error: "not_found" }, 404);
  }
}
