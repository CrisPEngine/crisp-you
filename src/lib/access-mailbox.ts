/** A single mailbox, not a display name, list or header. Accept plus-addressing and ASCII/punycode domains. */
export function validAccessMailbox(value: unknown): boolean {
  if (typeof value !== "string" || value.length > 254) return false;
  const parts = value.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (local.length > 64 || !/^[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*$/.test(local)) return false;
  const labels = domain.split(".");
  return labels.length >= 2 && labels.every(label => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label))
    && !/^[\d]+$/.test(labels[labels.length - 1]) && !/\s/.test(value);
}

/** Resend accepts either the address itself or one branded display name and one address. */
export function validAccessSender(value: string) {
  if (validAccessMailbox(value)) return true;
  if (value.includes("\n") || value.includes("\r")) return false;
  const parts = /^([\p{L}\p{N} ._’'&-]{1,72}) <([^<>]+)>$/u.exec(value);
  return Boolean(parts?.[1]?.trim() && validAccessMailbox(parts[2]));
}
