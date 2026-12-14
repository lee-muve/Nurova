'use client';

import Link from 'next/link';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { pageText } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { GradientHero } from '@/components/common/GradientHero';
import { RichText } from '@/components/common/RichText';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Swirl } from '@/components/home/Decorations';
import { container, sectionHeading } from '@/components/home/homeStyles';
import { ROUTES } from '@/constants';
import type { ResourcesContent } from '@/lib/content/resources';
import { cn } from '@/lib/utils';

const CATEGORIES_ID = 'resource-categories';

/** The coral card: heading, text and a button for each category, linking to the page that covers it. */
function Categories({ categories }: { categories: ResourcesContent['categories'] }) {
  return (
    <section
      id={CATEGORIES_ID}
      aria-labelledby={`${CATEGORIES_ID}-heading`}
      className={cn(
        container,
        'relative isolate mt-12 scroll-mt-24 overflow-hidden rounded-[2rem] bg-brand-coral px-5 pb-12 pt-12 text-center text-white sm:mt-16 sm:px-12 sm:pb-16 sm:pt-16',
        'xl:u-mt-101 xl:u-h-645 xl:u-rounded-50 xl:u-px-100 xl:u-pt-76 xl:pb-0'
      )}
    >
      <Swirl shape="resources-categories" strokeWidth={30} opacity={0.3} delay={0.4} className="-z-10 left-[-60%] top-0 w-[260%] sm:left-[-15%] sm:w-[130%] xl:left-0 xl:w-full" />
      <Stagger stagger={0.12}>
        <StaggerItem>
          <h2 id={`${CATEGORIES_ID}-heading`} className={sectionHeading}>
            {categories.title}
          </h2>
        </StaggerItem>
        <StaggerItem>
          <RichText value={categories.body} breaks="desktop" className={cn(pageText, 'mx-auto mt-5 max-w-3xl xl:u-mt-36 xl:max-w-none')} />
        </StaggerItem>
      </Stagger>
      <Stagger stagger={0.03} delay={0.2} className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-2.5 xl:u-mt-36 xl:u-max-w-960 xl:u-gap-x-18 xl:u-gap-y-17">
        {categories.items.map((item, i) => (
          <StaggerItem key={i} from="pop">
            <Link
              href={item.href || ROUTES.resources}
              className={cn(
                'inline-flex h-10 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-brand-purple transition duration-200',
                'hover:-translate-y-0.5 hover:bg-brand-purple hover:text-white hover:shadow-[0_10px_24px_rgba(108,6,154,0.3)]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-coral',
                'xl:u-h-50 xl:u-px-30 xl:u-text-20'
              )}
            >
              {item.label}
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/** The Resources landing page; `content` is edited in the dashboard (Website content → Resources). */
export function ResourcesPage({ content }: { content: ResourcesContent }) {
  const { hero, closing } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <GradientHero
        id="resources-heading"
        label={content.label}
        title={hero.title}
        body={hero.body}
        bodyWidth="xl:u-max-w-760"
        primary={{ label: hero.primaryCta, href: `#${CATEGORIES_ID}` }}
        secondary={{ label: hero.secondaryCta, href: hero.secondaryHref || ROUTES.contact }}
        image={hero.image}
        photoRises
        paddingTop={133}
        bodyGap="xl:u-mt-19"
        paddingBottom={132}
        swirlShape="resources-hero"
        swirlClassName="xl:left-0 xl:top-0 xl:w-full"
        imageClassName="ml-auto h-80 sm:h-[26rem] xl:bottom-0 xl:u-right-85 xl:u-h-870"
      />
      <Categories categories={content.categories} />
      <ClosingCta
        content={closing}
        variant="resources"
        colors={[STROKE_COLOURS[closing.strokeLeft], STROKE_COLOURS[closing.strokeRight]]}
        primaryHref={closing.primaryHref || ROUTES.book}
        paddingTop="xl:u-pt-94"
        secondaryHref={closing.secondaryHref || ROUTES.contact}
      />
    </div>
  );
}
