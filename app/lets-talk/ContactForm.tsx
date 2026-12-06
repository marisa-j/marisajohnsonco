"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);

  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite">
        <p className="display" style={{ margin: 0, fontSize: 32, letterSpacing: "-0.02em", color: "var(--ink)" }}>
          Thank you.
        </p>
        <p className="form-status" style={{ marginTop: 12 }}>
          Your note is in. I&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  const err = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values : undefined;

  return (
    <form className="contact-form" action={action} noValidate>
      <div className="field">
        <label className="label" htmlFor="t-name">
          Name
        </label>
        <input
          id="t-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={200}
          defaultValue={v?.name}
          aria-invalid={err.name ? true : undefined}
          aria-describedby={err.name ? "t-name-err" : undefined}
        />
        {err.name ? (
          <p id="t-name-err" className="field-error">
            {err.name}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label className="label" htmlFor="t-email">
          Email
        </label>
        <input
          id="t-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={320}
          defaultValue={v?.email}
          aria-invalid={err.email ? true : undefined}
          aria-describedby={err.email ? "t-email-err" : undefined}
        />
        {err.email ? (
          <p id="t-email-err" className="field-error">
            {err.email}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label className="label" htmlFor="t-msg">
          What are you building?
        </label>
        <textarea
          id="t-msg"
          name="message"
          rows={3}
          required
          maxLength={5000}
          defaultValue={v?.message}
          aria-invalid={err.message ? true : undefined}
          aria-describedby={err.message ? "t-msg-err" : undefined}
        />
        {err.message ? (
          <p id="t-msg-err" className="field-error">
            {err.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="t-company">Company</label>
        <input id="t-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.message ? (
        <p className="field-error" role="alert">
          {state.message}
        </p>
      ) : null}

      <button type="submit" className="cta" style={{ alignSelf: "flex-start" }} disabled={pending}>
        {pending ? "Sending…" : "Send →"}
      </button>
    </form>
  );
}
