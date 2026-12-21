'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { GradientHero } from '@/components/common/GradientHero';
import { LongArrow } from '@/components/common/LongArrow';
import { MultiLine } from '@/components/common/MultiLine';
import { SwipeRow, swipeCardSize, swipeCardVariants } from '@/components/about/SwipeRow';
import { pageText } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ClosingCta } from '@/components/home/ClosingCta';
import { container, sectionHeading } from '@/components/home/homeStyles';
import { ROUTES } from '@/constants';
import type { ProfessionalsOverviewContent } from '@/lib/content/professionals';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/common/RichText';

const SERVICES_ID = 'professional-services';

/**
 * "Our professional services": heading and text, then coral cards three at a
 * time (the same row as Our Approach's steps); the whole card is the link.
 */
function Services({ services }: { services: ProfessionalsOverviewContent['services'] }) {
  return (
    <section id={SERVICES_ID} aria-labelledby={`${SERVICES_ID}-heading`} className="mt-16 scroll-mt-24 sm:mt-20 xl:u-mt-93">
      <Stagger stagger={0.14} className={cn(container, 'text-center text-brand-purple')}>
        <StaggerItem>
          <h2 id={`${SERVICES_ID}-heading`} className={sectionHeading}>
            {services.title}
          </h2>
        </StaggerItem>
        <StaggerItem>
          <RichText value={services.body} breaks="desktop" className={cn(pageText, 'mx-auto mt-5 max-w-4xl xl:u-mt-31 xl:max-w-none')} />
        </StaggerItem>
      </Stagger>

      <SwipeRow label={services.title} labels={services.items.map((s) => s.title.replace(/\s*\n\s*/g, ' '))} desktopCarousel className="mt-6 xl:u-mt-28">
        {services.items.map((item, i) => (
          <motion.article
            key={i}
            custom={i}
            variants={swipeCardVariants}
            className={cn(
              swipeCardSize,
              'group relative flex min-h-[24rem] flex-col rounded-[1.75rem] bg-brand-coral p-7 text-white transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(247,86,88,0.35)]',
              'xl:u-h-580 xl:u-w-472 xl:u-rounded-30 xl:u-px-46 xl:u-pt-52 xl:u-pb-35'
            )}
          >
            <h3 className="text-[clamp(1.6rem,8vw,2rem)] font-bold leading-[1.05] break-words xl:u-text-50 xl:u-leading-50">
              <MultiLine text={item.title} always />
            </h3>
            <RichText value={item.body} breaks="none" className="mt-3 text-base leading-snug xl:u-mt-19 xl:u-text-25 xl:u-leading-35" />
            <Link
              href={item.href}
              className={cn(
                'mt-auto inline-flex items-center gap-4 self-end pt-8 text-sm font-semibold xl:u-gap-18 xl:u-pt-30 xl:u-text-20',
                // The whole card is the link's target; the focus ring goes round the card.
                'after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-brand-violet'
              )}
            >
              {item.linkLabel || services.cta}
              <span className="sr-only"> about {item.title.replace(/\s*\n\s*/g, ' ')}</span>
              <LongArrow className="w-12 transition-transform duration-300 ease-out group-hover:translate-x-1.5 xl:u-w-54" />
            </Link>
          </motion.article>
        ))}
      </SwipeRow>
    </section>
  );
}

/** The For Professionals overview; `content` is edited in the dashboard (Website content → For Professionals). */
export function ProfessionalsOverview({ content }: { content: ProfessionalsOverviewContent }) {
  const { hero, closing } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <GradientHero
        id="professionals-heading"
        label={content.label}
        title={hero.title}
        body={hero.body}
        bodyWidth="xl:u-max-w-900"
        primary={{ label: hero.primaryCta, href: `#${SERVICES_ID}` }}
        secondary={{ label: hero.secondaryCta, href: ROUTES.contact }}
        image={hero.image}
        tone="coral"
        photoRises
        titleClassName="xl:u-text-90 xl:u-leading-95"
        bodyGap="xl:u-mt-33"
        imageClassName="ml-auto h-80 sm:h-[26rem] xl:bottom-0 xl:right-0 xl:u-h-890"
        swirlClassName="xl:u-left-701 xl:-u-top-32 xl:u-w-912"
      />
      <Services services={content.services} />
      <ClosingCta
        content={closing}
        variant="support"
        colors={[STROKE_COLOURS[closing.strokeLeft], STROKE_COLOURS[closing.strokeRight]]}
        primaryHref={ROUTES.contact}
        paddingTop="xl:u-pt-96"
      />
    </div>
  );
}
