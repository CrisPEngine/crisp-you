import { site } from "../config/site";

type Enquiry = { requestId: string; email: string; workflow: string };
const escape = (value: string) => value.replace(/[&<>"']/g, c => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!
));

/** One fixed internal notification. The visitor gets an on-page receipt, not an unsolicited email. */
export function accessEmail({ requestId, email, workflow }: Enquiry, preview: boolean) {
  const note = workflow.trim() || "No note supplied.";
  const label = preview ? "Preview test" : "Website enquiry";
  const subject = (preview ? "[TEST] " : "") + "CRISP access request";
  const text = [
    "CRISP | Intelligence. Orchestrated.", label, "", "New access request", "",
    "Reply to: " + email, "Business goal:", note, "",
    "Reference: " + requestId, "Source: " + site.url + "/contact",
    "Reply directly to this email to answer the enquiry. This is not a marketing opt-in.",
  ].join("\n");
  // Live type and inline colours work even when images or web fonts are blocked.
  // Visitor content is text only and never becomes a link, image, subject or recipient.
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#F5F4ED;color:#172522;font:16px/1.5 Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:18px 8px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;text-align:left;background:#fff">
<tr><td bgcolor="#172522" style="padding:18px 24px;color:#F5F4ED;border-bottom:4px solid #D4F53C"><strong style="font:700 27px Arial,sans-serif">CRISP</strong><br>Intelligence. Orchestrated.</td></tr>
<tr><td style="padding:24px;overflow-wrap:anywhere"><p style="margin:0;font-size:13px">${label}</p><h1 style="margin:4px 0 20px;font:700 27px/1.15 Arial,sans-serif">New access request</h1>
<p style="margin:0 0 14px"><strong>Reply to</strong><br>${escape(email)}</p>
<p style="margin:0 0 20px"><strong>Business goal</strong><br>${escape(note).replace(/\r\n?|\n/g, "<br>")}</p>
<p style="margin:0">Reply directly to this email to answer the enquiry. This is not a marketing opt-in.</p></td></tr>
<tr><td bgcolor="#F5F4ED" style="padding:14px 24px;color:#172522;font:13px/1.5 Arial,sans-serif">Reference: ${escape(requestId)}<br>Source: crisp.you/contact</td></tr>
</table></td></tr></table></body></html>`;
  return { subject, text, html };
}
