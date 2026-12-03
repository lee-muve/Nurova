'use client';

import { CategoryList } from '@/components/common/CategoryList';
import { FaqAccordion } from '@/components/common/FaqAccordion';
import { PageLabel } from '@/components/about/PageLabel';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ClosingCta } from '@/components/home/ClosingCta';
import { container } from '@/components/home/homeStyles';
import { policyPath, type PoliciesContent } from '@/lib/content/policies';
import { cn } from '@/lib/utils';
import { toPlainText } from '@/lib/content/rich-text';

/**
 * Policies & Procedures: the same category buttons and scrolling list as the
 * FAQs page, in salmon and blush, each policy with a "View" button. The page
 * opens on the first category. `content` is edited in the dashboard
 * (Website content → Resources › Policies & Procedures).
 */
export function PoliciesPage({ content }: { content: PoliciesContent }) {
  const items = content.items.map((p) => ({
    question: p.title,
    answer: p.summary,
    categories: p.categories,
    link: toPlainText(p.body)
      ? { label: content.viewLabel, href: policyPath(p.slug) }
      : p.document
        ? { label: content.viewLabel, href: p.document, newTab: true }
        : p.href
          ? { label: content.viewLabel, href: p.href }
          : null,
  }));

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <section aria-labelledby="policies-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
        {/* The design has no heading beyond the label, so the page's heading is for screen readers. */}
        <h1 id="policies-heading" className="sr-only">
          {content.label}
        </h1>
        <PageLabel>{content.label}</PageLabel>
        <CategoryList
          id="policies-list"
          groupLabel="Policy categories"
          categories={content.categories}
          items={items}
          emptyText={content.emptyText}
          listHeight="xl:u-h-608"
          listGap="xl:u-mt-46"
          className="mt-8 xl:u-mt-88 xl:u-pl-100"
          render={(shown, key) => <FaqAccordion key={key} items={shown} bar="bg-[#fc8e8f] font-bold text-brand-purple" answer="bg-[#ffd6d6] text-black" />}
        />
      </section>

      <ClosingCta
        content={content.closing}
        variant="condition"
        colors={[STROKE_COLOURS[content.closing.strokeLeft], STROKE_COLOURS[content.closing.strokeRight]]}
        paddingTop="xl:u-pt-149"
      />
    </div>
  );
}
