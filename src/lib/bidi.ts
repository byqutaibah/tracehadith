const AR_CORE = '[\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF]';
const AR_WORD = `${AR_CORE}[\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF\\u200c\\u200d]*`;
const AR_BRIDGE = `[\\s،؛؟«»:\\.!…\\(\\)\\[\\]"'\\-/]+`;
const AR_CHAR_RE = new RegExp(AR_CORE);
const INLINE_ARABIC_RUN_RE = new RegExp(
  `(«?${AR_WORD}(?:${AR_BRIDGE}${AR_WORD})*(?:[\\.!؟…]?»|؟)?)`,
  'g'
);

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formatInlineBidi(text: string | null | undefined, isRtl: boolean): string {
  if (!text) return '';
  if (isRtl || !AR_CHAR_RE.test(text)) return escapeHtml(text);
  return text
    .split(INLINE_ARABIC_RUN_RE)
    .map((part) => {
      if (!part) return '';
      if (AR_CHAR_RE.test(part)) {
        const core = part.trim();
        const lead = part.slice(0, part.length - part.trimStart().length);
        const trail = part.slice(part.trimEnd().length);
        return `${escapeHtml(lead)}<bdi dir="rtl" lang="ar">${escapeHtml(core)}</bdi>${escapeHtml(trail)}`;
      }
      return escapeHtml(part);
    })
    .join('');
}
