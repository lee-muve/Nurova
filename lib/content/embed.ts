/**
 * Embedded forms (e.g. a Semble booking form). Editors paste the embed code
 * they were given, `<iframe src="…" …></iframe>`, or just the link inside it;
 * only the https address is ever used, so nothing else can be put on the page.
 */

/** The form's address, or null when there's none or it isn't a usable https link. */
export function embedSource(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const raw = value.trim();
  if (!raw) return null;
  const src = raw.includes('<') ? raw.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1] : raw;
  if (!src) return null;
  try {
    const url = new URL(src.replace(/&amp;/g, '&'));
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

/** For the dashboard: nothing pasted yet, a usable form, or something that isn't one. */
export function embedStatus(value: unknown): 'empty' | 'ok' | 'invalid' {
  if (typeof value !== 'string' || !value.trim()) return 'empty';
  return embedSource(value) ? 'ok' : 'invalid';
}
