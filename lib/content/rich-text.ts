/**
 * Helpers for rich text fields, shared by the site, the dashboard and the server.
 *
 * Rich text is stored as cleaned HTML (see sanitize.ts). Text saved before a
 * field became rich text is plain: a blank line separates paragraphs and a
 * single line break starts a new line. Both kinds are handled everywhere.
 */

const TAG = /<\/?(p|br|strong|em|u|s|a|ul|ol|li|h2|h3)\b[^>]*>/i;

/** Whether a value is rich text (HTML) rather than older plain text. */
export const isRichHtml = (value: string | null | undefined): boolean => Boolean(value && TAG.test(value));

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Plain text as HTML, for opening it in the editor: paragraphs at blank lines,
 * line breaks kept, and lines starting “## ” as section headings (the old
 * policy format).
 */
export function plainToHtml(value: string): string {
  if (!value.trim()) return '';
  if (isRichHtml(value)) return value;
  const blocks: string[] = [];
  for (const chunk of value.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const lines = chunk.split('\n');
    let paragraph: string[] = [];
    const flush = () => {
      if (paragraph.length) blocks.push(`<p>${paragraph.map(escapeHtml).join('<br>')}</p>`);
      paragraph = [];
    };
    for (const line of lines) {
      if (line.trim().startsWith('## ')) {
        flush();
        blocks.push(`<h2>${escapeHtml(line.trim().slice(3).trim())}</h2>`);
      } else if (line.trim()) paragraph.push(line.trim());
    }
    flush();
  }
  return blocks.join('');
}

/** The words only, without formatting: for search engine descriptions, summaries and labels. */
export function toPlainText(value: string | null | undefined): string {
  if (!value) return '';
  if (!isRichHtml(value)) return value.replace(/\s*\n\s*/g, ' ').trim();
  return value
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|li|h2|h3)>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}
