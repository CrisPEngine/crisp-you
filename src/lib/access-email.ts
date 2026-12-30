import { site } from "../config/site";
import { accessEmailLogo } from "./access-email-logo";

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
  // Email clients may block images; the supplied alt text and live tagline preserve identity.
  // The logo is a fixed CID attachment, not a remote image or visitor-controlled URL.
  // Table layout and inline styles retain the reading order in common email clients.
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background:#F5F4ED;color:#172522;font:16px/1.5 Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#F5F4ED" style="background:#F5F4ED"><tr><td align="center" style="padding:20px 12px">
<!--[if mso]><table role="presentation" width="560" align="center" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#FFFFFF" style="max-width:560px;table-layout:fixed;text-align:left;color:#172522;background:#FFFFFF;border:1px solid #DADFD8">
<tr><td bgcolor="#172522" style="padding:12px 24px 20px;color:#F5F4ED;background:#172522;border-bottom:3px solid #D4F53C">
<img src="cid:${accessEmailLogo.content_id}" width="220" height="78" alt="CRISP" style="display:block;border:0;width:220px;height:78px;max-width:100%;font:700 24px/1.3 Arial,Helvetica,sans-serif;color:#F5F4ED;background:#172522">
<p style="margin:0 0 0 12px;font:14px/1.4 Arial,Helvetica,sans-serif;color:#F5F4ED">Intelligence. Orchestrated.</p></td></tr>
<tr><td bgcolor="#FFFFFF" style="padding:24px 24px 20px;color:#172522;background:#FFFFFF;overflow-wrap:anywhere;word-break:break-word">
<p style="margin:0 0 10px;font:700 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:1.5px;color:#172522"><span style="background:#D4F53C;color:#172522;padding:4px 8px">${label}</span></p>
<h1 style="margin:0 0 22px;font:700 26px/1.24 Arial,Helvetica,sans-serif;letter-spacing:-0.6px;color:#172522">New website enquiry</h1>
<p style="margin:0 0 18px"><strong style="font:700 12px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.7px;text-transform:uppercase">Reply to</strong><br><span style="overflow-wrap:anywhere;word-break:break-all;font-size:16px;color:#172522">${escape(email)}</span></p>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#F5F4ED" style="border:1px solid #DADFD8;table-layout:fixed;background:#F5F4ED"><tr><td style="padding:15px 16px;color:#172522;word-break:break-word;overflow-wrap:anywhere">
<p style="margin:0 0 5px;font:700 12px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.7px;text-transform:uppercase">Business goal</p>
<p style="margin:0;font:16px/1.55 Arial,Helvetica,sans-serif">${escape(note).replace(/\r\n?|\n/g, "<br>")}</p></td></tr></table>
<p style="margin:20px 0 0;font:12px/1.55 Arial,Helvetica,sans-serif;color:#172522"><strong style="letter-spacing:.6px;text-transform:uppercase">Reference</strong><br><span style="font-family:monospace;overflow-wrap:anywhere;word-break:break-all">${escape(requestId)}</span></p></td></tr>
<tr><td bgcolor="#FFFFFF" style="padding:0 24px 24px;background:#FFFFFF;color:#172522">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#172522" style="background:#172522;table-layout:fixed"><tr><td style="padding:16px;color:#F5F4ED;border-left:3px solid #D4F53C">
<p style="margin:0 0 4px;font:700 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:1.1px;text-transform:uppercase;color:#D4F53C">${preview ? "Test only" : "Next step"}</p>
<p style="margin:0;font:14px/1.5 Arial,Helvetica,sans-serif;color:#F5F4ED">${preview ? `<strong>${nextStep}</strong>` : nextStep}</p></td></tr></table></td></tr>
<tr><td bgcolor="#F5F4ED" style="padding:16px 24px;color:#172522;background:#F5F4ED;border-top:1px solid #DADFD8;font:12px/1.55 Arial,Helvetica,sans-serif"><p style="margin:0 0 7px">${consentNote}</p><p style="margin:0">Source: <a href="${source}" style="color:#172522;text-decoration:underline;font-weight:700">crisp.you/contact</a></p></td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
  return { subject, text, html, attachments: [accessEmailLogo] };
}
