'use client';

import { Reveal } from '@/components/motion/Reveal';
import { CategoryList } from '@/components/common/CategoryList';
import { FaqAccordion } from '@/components/common/FaqAccordion';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ClosingCta } from '@/components/home/ClosingCta';
import { container } from '@/components/home/homeStyles';
import type { FaqPageContent } from '@/lib/content/faqs';
import { cn } from '@/lib/utils';

/** The FAQs: the heading, then the questions by category; "All" shows every question. */
export function FaqsPage({ content }: { content: FaqPageContent }) {
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <section aria-labelledby="faqs-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
        <PageLabel>{content.label}</PageLabel>
        <div className="xl:u-pl-100">
          <Reveal onLoad from="up" delay={0.15}>
            <h1 id="faqs-heading" className={cn(pageHeading, 'mt-6 text-brand-coral xl:u-mt-17')}>
              {content.title}
            </h1>
          </Reveal>

          <CategoryList
            id="faqs-list"
            groupLabel="Question categories"
            categories={content.categories}
            allLabel={content.allLabel}
            items={content.items}
            emptyText={content.emptyText}
            listHeight="xl:u-h-544"
            className="mt-6 xl:u-mt-38"
            render={(items, key) => <FaqAccordion key={key} items={items} bar="bg-brand-coral text-white" answer="bg-[#ffd4eb] text-black" />}
          />
        </div>
      </section>

      <ClosingCta content={content.closing} variant="condition" colors={[STROKE_COLOURS[content.closing.strokeLeft], STROKE_COLOURS[content.closing.strokeRight]]} />
    </div>
  );
}
