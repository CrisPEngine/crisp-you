"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { CrispButton } from "./Button";

export function RequestAccessForm() {
  const [workflow, setWorkflow] = useState("");
  const [feedback, setFeedback] = useState("");
  const subject = "CRISP pilot access";
  const address = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}`;
  const draft = workflow.trim();
  const email = draft ? `${address}&body=${encodeURIComponent(draft)}` : address;

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback("Workflow copied. Paste it into your email to the CRISP team.");
    } catch {
      setFeedback("Clipboard unavailable. Select the text in the field to copy it.");
    }
  }

  return (
    <section id="request-access" aria-labelledby="request-heading" className="scroll-mt-24 border-t-4 border-[var(--color-summit)] bg-[var(--color-snow)] p-5 sm:p-8">
      <h2 id="request-heading" className="crisp-h3">Email a pilot request</h2>
      <p className="mt-3 max-w-[46ch] text-sm leading-6 text-[var(--color-muted)]">Open an email to the CRISP team. Add a note here or in your email app, then send it when you’re ready.</p>
      <label htmlFor="access-workflow" className="mt-5 block text-sm font-bold">Your workflow <span className="font-normal text-[var(--color-muted)]">(optional)</span></label>
      <textarea id="access-workflow" rows={4} maxLength={1200} className="mt-2 block w-full border border-[var(--color-muted)] bg-[var(--color-alpine)] px-3 py-2 text-base placeholder:text-[var(--color-muted)]" value={workflow}
        placeholder="What are you making, who reviews it and where does it go?"
        onFocus={() => trackEvent("access_request_start", { page: "/contact" }, { onceKey: "access_request_start:/contact" })}
        onChange={(event) => { setWorkflow(event.target.value); setFeedback(""); }} />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <CrispButton href={email} event="access_request_email_open" eventProps={{ page: "/contact" }}>Open email <span aria-hidden="true">↗</span></CrispButton>
        <CrispButton variant="secondary" disabled={!draft} onClick={copy}>Copy note</CrispButton>
      </div>
      <p role="status" className="mt-2 text-sm">{feedback}</p>
      <a href={address} className="mt-3 inline-block break-all text-sm underline underline-offset-4">{site.contactEmail}</a>
    </section>
  );
}
