import 'server-only';
import sanitizeHtml from 'sanitize-html';
import { isRichHtml } from './rich-text';

/*
 * Cleans rich text from the dashboard before it's saved, so only simple
 * formatting can ever reach the site: paragraphs, line breaks, bold, italic,
 * underline, lists, section headings and links (web, email, phone and
 * addresses on this site). Anything else, such as scripts, styles, images or
 * pasted Word formatting, is removed.
 */

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ['p', 'br', 'strong', 'em', 'u', 's', 'a', 'ul', 'ol', 'li', 'h2', 'h3'],
  allowedAttributes: { a: ['href', 'target', 'rel'] },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowProtocolRelative: false,
  transformTags: {
    b: 'strong',
    i: 'em',
    h1: 'h2',
    h4: 'h3',
    h5: 'h3',
    h6: 'h3',
    div: 'p',
    // Links that open a new tab can't control the page that opened them.
    a: (tagName, attribs) => {
      const clean: sanitizeHtml.Attributes = { href: attribs.href ?? '' };
      if (attribs.target === '_blank') Object.assign(clean, { target: '_blank', rel: 'noopener noreferrer' });
      return { tagName, attribs: clean };
    },
  },
  exclusiveFilter: (frame) => frame.tag === 'a' && !frame.attribs.href,
};

/** Cleans one rich text value. Empty editor output (an empty paragraph) becomes ''. */
export function cleanRichText(html: string): string {
  if (!html.trim()) return '';
  // Plain text (saved before the field was rich text) is kept as it is; it's always shown as text, never as HTML.
  if (!/<[a-z!/][^>]*>/i.test(html)) return html;
  const clean = sanitizeHtml(html, OPTIONS).trim();
  if (/^(<p>(\s|<br\s*\/?>|&nbsp;)*<\/p>)*$/i.test(clean)) return '';
  // Keep it recognisable as HTML, so entities such as &amp; are decoded when shown.
  return isRichHtml(clean) ? clean : `<p>${clean}</p>`;
}
