'use client';

import { Reveal } from '@/components/motion/Reveal';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { container, gradient } from '@/components/home/homeStyles';
import type { PoliciesContent, Policy } from '@/lib/content/policies';
import { RichText } from '@/components/common/RichText';
import { plainToHtml } from '@/lib/content/rich-text';
import { cn } from '@/lib/utils';

/** "2026-12-03" → "3 December 2026"; anything else is shown as typed. */
function formatDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return value;
  const date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/**
 * A policy's own page: the gradient card with the title, then the date and the
 * policy text, which scrolls in the card from `lg` up (white track, coral
 * thumb); on smaller screens it runs down the page. It's edited with the
 * policies on the Policies & Procedures page in the dashboard.
 */
export function PolicyPage({ content, policy }: { content: PoliciesContent; policy: Policy }) {
  return (
    <div className="flex w-full flex-col overflow-x-clip pb-16 xl:u-pb-101">
      <section aria-labelledby="policy-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
        <PageLabel>{content.label}</PageLabel>
        <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-39">
          <article className={cn(gradient, 'rounded-[2rem] px-7 pb-10 pt-12 text-white sm:px-12 sm:pb-12 sm:pt-14 xl:u-rounded-50 xl:u-pl-100 xl:u-pr-43 xl:u-pt-80 xl:u-pb-39')}>
            <h1 id="policy-heading" className={pageHeading}>
              {policy.title}
            </h1>
            <div className="white-scrollbar mt-6 lg:max-h-[32rem] lg:overflow-y-auto lg:pr-8 xl:max-h-none xl:u-mt-33 xl:u-h-727 xl:u-pr-64">
              {policy.updated && (
                <p className="text-base leading-snug xl:u-text-25 xl:u-leading-35">
                  <span className="font-bold">{content.updatedLabel}</span> <time dateTime={policy.updated}>{formatDate(policy.updated)}</time>.
                </p>
              )}
              {/* Older policies use “## ” lines for headings; plainToHtml turns them into headings. Spacing as measured from the design. */}
              <RichText
                value={plainToHtml(policy.body)}
                className={cn(
                  pageText,
                  'mt-6 xl:u-mt-33 xl:[&>p:first-child]:mt-[calc(var(--u)*-8)]',
                  '[&_h2]:text-xl [&_h2]:leading-snug sm:[&_h2]:text-2xl xl:[&_h2]:text-[calc(var(--u)*45)] xl:[&_h2]:leading-[calc(var(--u)*50)]',
                  'xl:[&>*+*]:mt-[calc(var(--u)*22)] xl:[&>h2+*]:mt-[calc(var(--u)*2)] xl:[&>*+h2]:mt-[calc(var(--u)*38)]'
                )}
              />
            </div>
          </article>
        </Reveal>
      </section>
    </div>
  );
}
