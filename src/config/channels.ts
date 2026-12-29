/** Official X platform mark (Mathematical Double-Struck Capital X, U+1D54F). */
export const X_MARK = "\u{1D54F}";

export function channelDisplayName(name: string): string {
  return name === "X" ? X_MARK : name;
}

/** Replace visible platform "X" references with 𝕏 in prose. */
export function formatPlatformText(text: string): string {
  if (text === "X") return X_MARK;

  return text
    .replace(/\b(\d+)\s+X\s+posts\b/g, `$1 ${X_MARK} posts`)
    .replace(/\bX\s+posts\b/g, `${X_MARK} posts`)
    .replace(/\bX\s+export\b/g, `${X_MARK} export`)
    .replace(/\bX\s+drafts\b/g, `${X_MARK} drafts`)
    .replace(/\bX\s+draft\b/g, `${X_MARK} draft`)
    .replace(/\bX\s+thread\b/g, `${X_MARK} thread`)
    .replace(/LinkedIn\s+auto-publish,\s+X\s+export/g, `LinkedIn auto-publish, ${X_MARK} export`)
    .replace(/LinkedIn\s+and\s+Meta\s+auto-publish,\s+X\s+export/g, `LinkedIn and Meta auto-publish, ${X_MARK} export`)
    .replace(/Blog\s+and\s+X\s+export/g, `Blog and ${X_MARK} export`)
    .replace(/Export\s+X\s+drafts/g, `Export ${X_MARK} drafts`)
    .replace(/Short-form\s+presence\s+on\s+X\b/g, `Short-form presence on ${X_MARK}`)
    .replace(/publish\s+to\s+X\b/g, `publish to ${X_MARK}`)
    .replace(/treats\s+X\s+as\b/g, `treats ${X_MARK} as`)
    .replace(/\bX\s+is\s+currently\b/g, `${X_MARK} is currently`)
    .replace(/\bX\s+and\s+blog\s+use\s+export\b/g, `${X_MARK} and blog use export`)
    .replace(/,\s+X\s+and\s+/g, `, ${X_MARK} and `)
    .replace(/,\s+X,/g, `, ${X_MARK},`)
    .replace(/,\s+X\s+/g, `, ${X_MARK} `)
    .replace(/\bX\s+and\s+blog\b/g, `${X_MARK} and blog`)
    .replace(/\bX\s+and\s+Meta\b/g, `${X_MARK} and Meta`)
    .replace(/\bto\s+X\b/g, `to ${X_MARK}`)
    .replace(/\bon\s+X\b/g, `on ${X_MARK}`);
}
