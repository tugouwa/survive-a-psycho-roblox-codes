"use client";

// The contact-message tool (tool spec contact-message): a message is required,
// the email is optional and only for the reply. The form posts to the site's
// own Worker, which stores the message in D1 and answers; the status line
// says whether it was stored. On success the unsent draft is cleared.
import { useState, type FormEvent } from "react";
import type { UiStrings } from "../../lib/ui-strings";

type FormStatus = "idle" | "sending" | "sent" | "failed";

export default function ContactForm({ t }: { t: UiStrings }) {
  const [kind, setKind] = useState("broken_code");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ email?: string; message?: string }>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [note, setNote] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: { email?: string; message?: string } = {};
    if (!message.trim()) next.message = t.errMessage;
    const mail = email.trim();
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) next.email = t.errEmail;
    setErrors(next);
    if (next.message || next.email) {
      setStatus("failed");
      setNote("");
      return;
    }
    setStatus("sending");
    setNote(t.sendingLabel);
    try {
      const res = await fetch("/api/_site/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, email: mail, message: message.trim() }),
      });
      if (res.ok) {
        setStatus("sent");
        setNote(t.sentOk);
        setMessage("");
        setErrors({});
      } else {
        setStatus("failed");
        setNote(t.sentFail);
      }
    } catch {
      setStatus("failed");
      setNote(t.sentFail);
    }
  }

  const state =
    status === "sent" ? "success" : status === "failed" ? "error" : status === "sending" ? "working" : "idle";

  return (
    <div
      className="ss-form-card"
      data-capability="contact-message"
      data-operation="contact-send"
      data-state={state}
    >
      <form className="ss-form" data-shipsite-contact noValidate onSubmit={submit}>
        <div className="field">
          <label htmlFor="cf-kind">{t.kindLabel}</label>
          <select id="cf-kind" name="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="broken_code">{t.kindBroken}</option>
            <option value="correction">{t.kindCorrection}</option>
            <option value="privacy">{t.kindPrivacy}</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-email">{t.emailLabel}</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
          />
          {errors.email && (
            <p className="field-error" id="cf-email-err">
              {errors.email}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="cf-message">{t.messageLabel}</label>
          <textarea
            id="cf-message"
            name="message"
            placeholder={t.messagePlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "cf-message-err" : undefined}
          />
          {errors.message && (
            <p className="field-error" id="cf-message-err">
              {errors.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="ss-primary"
          data-jtbd-action="contact-send"
          aria-busy={status === "sending"}
          disabled={status === "sending"}
        >
          {status === "sending" ? t.sendingLabel : t.sendLabel}
        </button>
        <p
          className="form-status"
          data-tool-output="contact"
          data-state={state}
          data-shipsite-status
          role="status"
          aria-live="polite"
          data-ok={status === "sent" ? "1" : status === "failed" ? "0" : undefined}
        >
          {note}
        </p>
      </form>
    </div>
  );
}
