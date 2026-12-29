"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { CrispButton } from "./Button";

export function RequestAccessForm({ serverDelivery = false }: { serverDelivery?: boolean }) {
  const [workflow, setWorkflow] = useState("");
  const [feedback, setFeedback] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ status: "accepted" | "error"; message: string }>();
  const attempt = useRef<{ requestId: string; email: string; workflow: string }>(null);
  const subject = "CRISP pilot access";
  const address = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}`;
  const draft = workflow.trim();
  const email = draft ? `${address}&body=${encodeURIComponent(draft)}` : address;

  function trackStart() {
    trackEvent("access_request_start", { page: "/contact" }, { onceKey: "access_request_start:/contact" });
  }

  function openEmail(location: "open_email" | "email_address") {
    trackStart();
    trackEvent("access_request_email_open", { page: "/contact", location });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback("Workflow copied. Paste it into your email to the CRISP team.");
    } catch {
      setFeedback("Clipboard unavailable. Select the text in the field to copy it.");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!serverDelivery || pending || result?.status === "accepted") return;
    const emailValue = replyTo.trim();
    if (attempt.current?.email !== emailValue || attempt.current.workflow !== draft) {
      attempt.current = { requestId: crypto.randomUUID(), email: emailValue, workflow: draft };
    }
    trackStart();
    setPending(true);
    setResult(undefined);
    try {
      const receipt = await fetch("/api/access-request", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(attempt.current),
      });
      if (receipt.status === 422 || receipt.status === 413) {
        setResult({ status: "error", message: "Please check your email address and keep the workflow note under 1,200 characters." });
        return;
      }
      if (receipt.status === 429) {
        setResult({ status: "error", message: "Please wait before trying again, or use the email link below." });
        return;
      }
      if (receipt.status !== 202 || (await receipt.json()).ok !== true) throw new Error("Delivery unconfirmed");
      trackEvent("access_request_accepted", { page: "/contact" });
      setResult({ status: "accepted", message: "Your request was accepted for delivery. The CRISP team can reply to the address you provided." });
    } catch {
      setResult({ status: "error", message: "We couldn’t confirm delivery. Select Send request to retry safely, or use the email link below." });
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="request-access" aria-labelledby="request-heading" className="scroll-mt-24 border-t-4 border-[var(--color-summit)] bg-[var(--color-snow)] p-5 sm:p-8">
      <h2 id="request-heading" className="crisp-h3">{serverDelivery ? "Request pilot access" : "Email a pilot request"}</h2>
      <p className="mt-3 max-w-[46ch] text-sm leading-6 text-[var(--color-muted)]">{serverDelivery ? "Leave an email address so the CRISP team can respond about pilot fit." : "Open an email to the CRISP team. Add a note here or in your email app, then send it when you’re ready."}</p>
      <form onSubmit={submit}>
        {serverDelivery && (
          <>
            <label htmlFor="access-email" className="mt-5 block text-sm font-bold">Email address</label>
            <input id="access-email" type="email" autoComplete="email" required maxLength={254} value={replyTo}
              disabled={pending || result?.status === "accepted"} onChange={(event) => { setReplyTo(event.target.value); setResult(undefined); }}
              className="mt-2 block w-full border border-[var(--color-muted)] bg-[var(--color-alpine)] px-3 py-2 text-base" />
          </>
        )}
        <label htmlFor="access-workflow" className="mt-5 block text-sm font-bold">Your workflow <span className="font-normal text-[var(--color-muted)]">(optional)</span></label>
        <textarea id="access-workflow" rows={4} maxLength={1200} className="mt-2 block w-full border border-[var(--color-muted)] bg-[var(--color-alpine)] px-3 py-2 text-base placeholder:text-[var(--color-muted)]" value={workflow}
          placeholder="What are you making, who reviews it and where does it go?" disabled={pending || result?.status === "accepted"}
          onChange={(event) => {
            const value = event.target.value;
            setWorkflow(value);
            setFeedback("");
            setResult(undefined);
            if (value.trim()) trackStart();
          }} />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {serverDelivery ? (
            <CrispButton type="submit" disabled={pending || result?.status === "accepted"} aria-busy={pending || undefined}>
              {pending ? "Sending request…" : "Send request"}
            </CrispButton>
          ) : <CrispButton href={email} onClick={() => openEmail("open_email")}>Open email <span aria-hidden="true">↗</span></CrispButton>}
          <CrispButton variant="secondary" disabled={!draft} onClick={copy}>Copy note</CrispButton>
        </div>
        {result && <p role={result.status === "error" ? "alert" : "status"} className="mt-3 text-sm">{result.message}</p>}
      </form>
      <p role="status" className={feedback ? "mt-2 text-sm" : "sr-only"}>{feedback}</p>
      <a href={serverDelivery ? email : address} onClick={() => openEmail("email_address")} className="mt-3 inline-block break-all text-sm underline underline-offset-4">{site.contactEmail}</a>
    </section>
  );
}
