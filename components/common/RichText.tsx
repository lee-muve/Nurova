import { Fragment } from 'react';
import { isRichHtml } from '@/lib/content/rich-text';
import { cn } from '@/lib/utils';

/**
 * Formatting inside rich text: space between paragraphs, lists, links and
 * section headings. Sizes and colours come from the surrounding text.
 */
const PROSE =
  '[&>*+*]:mt-[0.75em] [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:opacity-80 [&_strong]:font-bold [&_em]:italic [&_u]:underline [&_s]:line-through ' +
  '[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-[1.25em] [&_ol]:pl-[1.4em] [&_li+li]:mt-[0.2em] [&_li>p]:m-0 ' +
  '[&_h2]:text-[1.35em] [&_h2]:font-bold [&_h2]:leading-tight [&_h3]:text-[1.15em] [&_h3]:font-bold [&_h3]:leading-snug [&>h2+*]:mt-[0.3em] [&>h3+*]:mt-[0.3em] [&>*+h2]:mt-[1.1em] [&>*+h3]:mt-[1em]';

/**
 * Shows a rich text field. Values from the editor are HTML, cleaned on save
 * (lib/content/sanitize.ts); older plain text still shows as before, with
 * blank lines as paragraphs.
 *
 * `breaks="desktop"`: single line breaks only apply from `xl` up, where the
 * layout follows the design (like headings, see MultiLine); on smaller screens
 * the words just wrap. `breaks="always"` keeps every line break. `breaks="none"`
 * ignores line breaks in older plain text (formatting from the editor is kept).
 */
export function RichText({ value, className, breaks = 'always', id }: { value: string; className?: string; breaks?: 'always' | 'desktop' | 'none'; id?: string }) {
  if (!value) return null;

  if (isRichHtml(value)) {
    const html = breaks === 'desktop' ? value.replace(/<br\s*\/?>/gi, ' <br class="hidden xl:inline">') : value;
    // Safe: the HTML was cleaned to a small allowlist when it was saved.
    return <div id={id} className={cn(PROSE, className)} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  const paragraphs = value.split(/\n\s*\n/).filter((p) => p.trim());
  return (
    <div id={id} className={cn(PROSE, className)}>
      {paragraphs.map((paragraph, i) => (
        <p key={i}>
          {paragraph.split('\n').map((line, j) => (
            <Fragment key={j}>
              {j > 0 &&
                (breaks === 'none' ? (
                  ' '
                ) : (
                  <>
                    {' '}
                    <br className={breaks === 'desktop' ? 'hidden xl:inline' : undefined} />
                  </>
                ))}
              {line}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}
