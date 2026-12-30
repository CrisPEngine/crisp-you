import { site } from "../config/site";

type Enquiry = { requestId: string; email: string; workflow: string };
const escape = (value: string) => value.replace(/[&<>"']/g, c => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!
));

/** One fixed internal notification. The visitor gets an on-page receipt, not an unsolicited email. */
export function accessEmail({ requestId, email, workflow }: Enquiry, preview: boolean) {
  const note = workflow.trim() || "No note supplied.";
  const label = preview ? "Preview test" : "Website enquiry";
  const subject = (preview ? "[TEST] " : "") + "CRISP website enquiry";
  const nextStep = preview
    ? "This is a delivery test. Do not reply or treat it as a real enquiry."
    : "Reply directly to this email to answer the enquiry.";
  const consentNote = "This is not a marketing opt-in.";
  const source = site.url + "/contact";
  const text = [
    "CRISP | Intelligence. Orchestrated.", label, "", "New website enquiry", "",
    "Reply to: " + email, "Business goal:", note, "",
    "Reference: " + requestId, "", nextStep, consentNote, "",
    "Source: " + source,
  ].join("\n");
  // Accessible live wordmark: no embedded SVG, blocked assets, web fonts or tracking pixels.
  // Use inline colors and a conditional Outlook width; the reading order remains clear without CSS.
  // Visitor content is text only and never becomes a link, image, subject or recipient.
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#F5F4ED;color:#172522;font:16px/1.5 Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#F5F4ED"><tr><td align="center" style="padding:12px 8px">
<!--[if mso]><table role="presentation" width="540" align="center" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#FFFFFF" style="max-width:540px;table-layout:fixed;text-align:left;color:#172522;background:#FFFFFF">
<tr><td bgcolor="#172522" style="padding:14px 20px;color:#F5F4ED;background:#172522;border-bottom:3px solid #D4F53C"><strong style="font:700 23px/1.15 Arial,Helvetica,sans-serif;letter-spacing:1px">CRISP</strong><br><span style="font:13px/1.4 Arial,Helvetica,sans-serif">Intelligence. Orchestrated.</span></td></tr>
<tr><td bgcolor="#FFFFFF" style="padding:20px;color:#172522;background:#FFFFFF;overflow-wrap:anywhere;word-break:break-word"><p style="margin:0 0 4px;font:700 12px/1.4 Arial,Helvetica,sans-serif">${label}</p><h1 style="margin:0 0 18px;font:700 24px/1.2 Arial,Helvetica,sans-serif">New website enquiry</h1>
<p style="margin:0 0 14px"><strong style="font-size:13px">Reply to</strong><br><span style="overflow-wrap:anywhere;word-break:break-all">${escape(email)}</span></p>
<p style="margin:0 0 18px"><strong style="font-size:13px">Business goal</strong><br>${escape(note).replace(/\r\n?|\n/g, "<br>")}</p>
<p style="margin:0;border-top:1px solid #DADFD8;padding-top:14px;font-size:13px"><strong>Reference</strong><br><span style="font-family:monospace;overflow-wrap:anywhere;word-break:break-all">${escape(requestId)}</span></p></td></tr>
<tr><td bgcolor="#F5F4ED" style="padding:14px 20px;color:#172522;background:#F5F4ED;font:14px/1.5 Arial,Helvetica,sans-serif"><p style="margin:0 0 6px">${preview ? `<strong>${nextStep}</strong>` : nextStep}</p><p style="margin:0 0 10px;font-size:13px">${consentNote}</p><p style="margin:0;font-size:13px">Source: <a href="${source}" style="color:#172522;text-decoration:underline;font-weight:700">crisp.you/contact</a></p></td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
  return { subject, text, html };
}
