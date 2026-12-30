"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { validAccessMailbox } from "@/lib/access-mailbox";
import { trackEvent } from "@/lib/analytics";
import { CrispButton } from "./Button";
import { toast } from "./Toaster";

export function RequestAccessForm({ serverDelivery = false, preview = false }: { serverDelivery?: boolean; preview?: boolean }) {
  const [workflow, setWorkflow] = useState("");
  const [feedback, setFeedback] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ status: "accepted" | "error"; title?: string; message: string; reference?: string }>();
  const [emailError, setEmailError] = useState("");
  const emailField = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const attempt = useRef<{ requestId: string; email: string; workflow: string }>(null);
  const subject = "CRISP enquiry";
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
      toast("Note copied. Paste it into your email.");
    } catch {
      setFeedback("Clipboard unavailable. Select the text in the field to copy it.");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!serverDelivery || pending) return;
    const emailValue = replyTo.trim();
    if (!validAccessMailbox(emailValue)) {
      setEmailError(emailValue ? "Use the format name@example.com." : "Enter an email address so we can reply.");
      emailField.current?.focus();
      return;
    }
    if (attempt.current?.email !== emailValue || attempt.current.workflow !== draft) {
      attempt.current = { requestId: crypto.randomUUID(), email: emailValue, workflow: draft };
    }
    trackStart();
    trackEvent("access_request_submit", { page: "/contact" });
    setPending(true);
    setResult(undefined);
    try {
      const receipt = await fetch("/api/access-request", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(website ? { ...attempt.current, website } : attempt.current),
        // Longer than the server’s own limit, so a slow answer is never reported as a success.
        signal: AbortSignal.timeout(12_000),
      });
      if (receipt.status === 422 || receipt.status === 413) {
        setResult({ status: "error", title: "Something needs correcting.", message: "Check your email address and keep the note to 1,200 characters or fewer, then try again." });
        return;
      }
      if (receipt.status === 429) {
        setResult({ status: "error", title: "Please wait a few minutes.", message: "Too many requests just now. Wait before trying again, or email us using the link below." });
        return;
      }
      const accepted = receipt.status === 202 ? await receipt.json() : null;
      if (accepted?.ok !== true || accepted.requestId !== attempt.current.requestId) throw new Error("Delivery unconfirmed");
      trackEvent("access_request_accepted", { page: "/contact" });
      setResult({ status: "accepted", reference: accepted.requestId, message: "The CRISP team will reply to the address you gave. This isn’t a purchase, and it doesn’t hold a founding place." });
    } catch {
      setResult({ status: "error", title: "We can’t tell whether that arrived.", message: "We couldn’t confirm your request was accepted. You can retry here without changing the details. Or email us instead." });
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    if (result?.status === "accepted") confirmation.current?.focus();
  }, [result]);

  const accepted = result?.status === "accepted";
  const field = "mt-2 block w-full rounded-[2px] border border-[var(--color-muted)] bg-[var(--color-alpine)] px-3 py-2.5 text-base transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-mineral)] focus:border-[var(--color-mineral)] focus:shadow-[inset_4px_0_0_var(--color-summit)] aria-invalid:border-2 aria-invalid:border-[var(--color-mineral)]";

  return (
    <section id="request-access" aria-labelledby="request-heading" className="relative scroll-mt-24 border-t-4 border-[var(--color-summit)] bg-[var(--color-snow)] p-5 sm:p-8">
      {accepted ? (
        <div className="crisp-confirm crisp-receipt">
          <p aria-hidden="true" className="crisp-receipt-mark"><svg viewBox="0 0 24 24" focusable="false"><path d="M4 12.5 10 18 20 6" /></svg></p>
          <h2 id="request-heading" ref={confirmation} tabIndex={-1} className="crisp-h2 outline-none">Request accepted for delivery.</h2>
          <p role="status" className="crisp-body mt-4 max-w-[46ch]">{result.message}</p>
          <dl>
            <div><dt>What this means</dt><dd>Our delivery service took the request. It isn’t confirmation that someone has read it yet.</dd></div>
            {preview && <div><dt>Test request</dt><dd>You sent this from a preview, so it’s marked as a test.</dd></div>}
            {result.reference && <div><dt>Request reference</dt><dd className="break-all">{result.reference}</dd></div>}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3"><CrispButton href="/demo" variant="secondary">Look through the demo</CrispButton><CrispButton href="/roadmap" variant="ghost">See the roadmap</CrispButton></div>
        </div>
      ) : (
        <>
          <h2 id="request-heading" className="crisp-h3">{serverDelivery ? "Ask for access, or ask a question" : "Email us about CRISP"}</h2>
          {preview && !serverDelivery && (
            <p className="mt-3 border-l-4 border-[var(--color-mineral)] bg-[var(--color-alpine)] px-4 py-3 text-sm leading-6"><strong>This is a preview of the site.</strong> The request form is switched off here. The button below opens your own email app instead.</p>
          )}
          {preview && serverDelivery && (
            <p className="mt-3 border-l-4 border-[var(--color-mineral)] bg-[var(--color-alpine)] px-4 py-3 text-sm leading-6"><strong>Test mode.</strong> Requests sent from this preview are delivered and marked as tests.</p>
          )}
          <p className="mt-3 max-w-[46ch] text-sm leading-6 text-[var(--color-muted)]">{serverDelivery ? "We only need an address to reply to. The CRISP team confirms fit, price, usage and terms by email, and then you choose." : "Add a note if you like, then open it in your email app. Nothing is sent until you send it."}</p>
          <form onSubmit={submit} noValidate data-sending={pending || undefined} className="crisp-request">
            {serverDelivery && (
              <>
                <label htmlFor="access-email" className="mt-5 block text-sm font-bold">Email address</label>
                <input ref={emailField} id="access-email" type="email" autoComplete="email" required maxLength={254} value={replyTo} disabled={pending}
                  aria-invalid={emailError ? true : undefined} aria-describedby={emailError ? "access-email-error" : undefined}
                  onChange={(event) => { setReplyTo(event.target.value); setEmailError(""); setResult(undefined); }} className={`${field} h-[2.875rem]`} />
                {/* The line is always there, so a correction never pushes the button away from the pointer. */}
                <div className="mt-1.5 min-h-5 text-sm font-bold max-[400px]:min-h-10">{emailError && <p id="access-email-error" role="alert" className="crisp-confirm leading-5">{emailError}</p>}</div>
              </>
            )}
            <label htmlFor="access-workflow" className={`${serverDelivery ? "mt-3.5" : "mt-5"} block text-sm font-bold`}>What do you want more of, or what would you like to ask? <span className="font-normal text-[var(--color-muted)]">(optional)</span></label>
            <p id="access-workflow-hint" className="mt-1 text-sm text-[var(--color-muted)]">For example: we’re a 20-person clinic that wants more physiotherapy bookings, and our website is out of date. Please leave out anything confidential.</p>
            <textarea id="access-workflow" rows={4} maxLength={1200} aria-describedby="access-workflow-hint" className={field} value={workflow} disabled={pending}
              onChange={(event) => {
                const value = event.target.value;
                setWorkflow(value);
                setFeedback("");
                setResult(undefined);
                if (value.trim()) trackStart();
              }} />
            {serverDelivery && (
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="access-website">Leave this empty</label>
                <input id="access-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
              </div>
            )}
            {/* Sits in the space above the button, so it never pushes it. */}
            {workflow.length > 1000 && <p id="access-workflow-count" className="-mb-5 text-sm leading-5 text-[var(--color-muted)]">{1200 - workflow.length} characters left</p>}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              {serverDelivery ? (
                <CrispButton type="submit" disabled={pending} aria-busy={pending || undefined}>
                  {/* Both labels hold the width, so the button stays the same size while it sends. */}
                  <span className="inline-grid text-center *:[grid-area:1/1]"><span className={pending ? "invisible" : undefined}>Send request</span><span className={pending ? undefined : "invisible"}>Sending request…</span></span>
                </CrispButton>
              ) : <CrispButton href={email} onClick={() => openEmail("open_email")}>Open email</CrispButton>}
              {!serverDelivery && <CrispButton variant="secondary" disabled={!draft} onClick={copy}>Copy note</CrispButton>}
              {serverDelivery && <p role="status" className="text-sm text-[var(--color-muted)]">{pending ? "Waiting for confirmation. Please keep this page open." : ""}</p>}
            </div>
            {result && (
              <div role="alert" className="crisp-confirm crisp-request-problem">
                <p className="font-display text-lg font-semibold">{result.title}</p>
                <p className="mt-1">{result.message}</p>
                <a href={email} onClick={() => openEmail("open_email")}>Email your request instead</a>
              </div>
            )}
          </form>
          <p role="status" className={feedback ? "mt-2 text-sm" : "sr-only"}>{feedback}</p>
          <p className="mt-5 text-sm text-[var(--color-muted)]">Prefer email? <a href={serverDelivery ? email : address} onClick={() => openEmail("email_address")} className="inline-block break-all py-1 text-[var(--color-mineral)] underline underline-offset-4">{site.contactEmail}</a></p>
          <p className="mt-2 text-sm text-[var(--color-muted)]">{serverDelivery ? "Sending this form sends a message to the CRISP team, and we use your details to answer it. It doesn’t create an account, start a payment or subscription, or sign you up for marketing." : "We use these details to answer your request."} <Link href="/privacy" className="inline-block py-1 underline underline-offset-4">Privacy Policy</Link></p>
        </>
      )}
    </section>
  );
}
