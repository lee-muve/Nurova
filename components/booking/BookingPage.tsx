'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { PageLabel } from '@/components/about/PageLabel';
import { SwipeRow, swipeCardSize, swipeCardVariants } from '@/components/about/SwipeRow';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { LongArrow } from '@/components/common/LongArrow';
import { MultiLine } from '@/components/common/MultiLine';
import { RichText } from '@/components/common/RichText';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Swirl } from '@/components/home/Decorations';
import { container, gradient, sectionHeading } from '@/components/home/homeStyles';
import { ButtonLink } from '@/components/ui/button';
import { ROUTES } from '@/constants';
import type { BookingContent } from '@/lib/content/booking';
import { slugify } from '@/lib/slug';
import { cn } from '@/lib/utils';
import { BookingDialog } from './BookingDialog';

const oneLine = (text: string) => text.replace(/\s*\n\s*/g, ' ');

/** The card's shape, shared by the coral booking cards and the violet assessment cards. */
const card = cn(
  swipeCardSize,
  'group relative flex min-h-[24rem] flex-col rounded-[1.75rem] p-7 text-white transition duration-300 ease-out hover:-translate-y-1.5',
  'xl:u-w-472 xl:u-rounded-30 xl:u-px-46 xl:u-pb-39'
);
const cardTitle = 'text-[clamp(1.6rem,8vw,2rem)] font-bold leading-[1.05] break-words xl:u-text-50 xl:u-leading-50';
const cardBody = 'mt-3 text-base leading-snug xl:u-mt-19 xl:u-text-25 xl:u-leading-35';
/** The link at the bottom right; its `after` covers the card, so the whole card is pressable. */
const cardLinkBase = cn(
  'mt-auto inline-flex items-center gap-4 self-end pt-8 text-sm font-semibold xl:u-pt-30 xl:u-text-20',
  'after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-brand-purple'
);
const cardLink = cn(cardLinkBase, 'xl:u-gap-18');
/** The booking cards’ links sit closer to their arrow, so the longer labels fit on one line as in the design. */
const bookingLink = cn(cardLinkBase, 'text-right xl:u-gap-14');
const arrow = 'w-12 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5 xl:u-w-54';

/**
 * The gradient card with the centred heading; the booking cards sit over its
 * bottom edge (they're pulled up by the same amount the card leaves free).
 */
function Hero({ label, hero }: Pick<BookingContent, 'label' | 'hero'>) {
  return (
    <section aria-labelledby="booking-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
      <PageLabel>{label}</PageLabel>
      <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-39">
        <div className="relative isolate overflow-hidden rounded-[2rem] px-6 pb-28 pt-12 text-center text-white sm:px-12 sm:pb-36 sm:pt-16 xl:u-h-549 xl:u-rounded-50 xl:u-px-100 xl:u-pt-88 xl:pb-0">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className={cn('absolute inset-0', gradient)} />
            <Swirl shape="booking-loop" strokeWidth={30} delay={0.9} className="left-[-45%] top-0 w-[220%] sm:left-[-15%] sm:w-[140%] xl:inset-0 xl:w-full" />
          </div>
          <Stagger onLoad delay={0.4} stagger={0.15}>
            <StaggerItem>
              <h1 id="booking-heading" className={pageHeading}>
                <MultiLine text={hero.title} />
              </h1>
            </StaggerItem>
            <StaggerItem>
              <RichText value={hero.body} breaks="desktop" className={cn(pageText, 'mx-auto mt-5 max-w-3xl xl:u-mt-11 xl:max-w-none')} />
            </StaggerItem>
          </Stagger>
        </div>
      </Reveal>
    </section>
  );
}

/** The coral cards; each opens the terms, then its Semble booking form in a new tab. */
function Options({ options, terms }: Pick<BookingContent, 'options' | 'terms'>) {
  return (
    <section aria-label="Booking options" className="relative z-10 -mt-20 sm:-mt-28 xl:-u-mt-183">
      <SwipeRow label="Booking options" labels={options.map((o) => oneLine(o.title))} desktopCarousel xlWidth="xl:u-w-1518" xlGap="xl:u-gap-51" dotsGap="xl:u-mt-37">
        {options.map((option, i) => (
          <motion.article
            key={i}
            custom={i}
            variants={swipeCardVariants}
            className={cn(card, 'bg-brand-coral hover:shadow-[0_18px_40px_rgba(247,86,88,0.35)] xl:u-h-581 xl:u-pt-53')}
          >
            <h2 className={cardTitle}>
              <MultiLine text={option.title} always />
            </h2>
            <RichText value={option.body} breaks="none" className={cardBody} />
            <BookingDialog title={oneLine(option.title)} source={option.bookingUrl} terms={terms} fallbackHref={option.href || ROUTES.contact} slug={slugify(oneLine(option.title))} className={bookingLink}>
              {option.cta}
              <LongArrow className={arrow} />
            </BookingDialog>
          </motion.article>
        ))}
      </SwipeRow>
    </section>
  );
}

function Help({ help }: { help: BookingContent['help'] }) {
  return (
    <section aria-labelledby="booking-help-heading" className="mt-16 px-5 text-center text-brand-purple sm:mt-20 sm:px-8 xl:u-mt-103">
      <Stagger stagger={0.14}>
        <StaggerItem>
          <h2 id="booking-help-heading" className={sectionHeading}>
            {help.title}
          </h2>
        </StaggerItem>
        <StaggerItem>
          <RichText value={help.body} breaks="desktop" className={cn(pageText, 'mx-auto mt-5 max-w-3xl xl:u-mt-37 xl:max-w-none')} />
        </StaggerItem>
        <StaggerItem className="mt-8 flex flex-wrap justify-center gap-3 xl:u-mt-35 xl:u-gap-24">
          {help.primaryCta && (
            <ButtonLink href={help.primaryHref || ROUTES.assessments} variant="purple">
              {help.primaryCta}
            </ButtonLink>
          )}
          {help.secondaryCta && (
            <ButtonLink href={help.secondaryHref || ROUTES.contact} variant="outlinePurple">
              {help.secondaryCta}
            </ButtonLink>
          )}
        </StaggerItem>
      </Stagger>
    </section>
  );
}

/** The violet cards, each linking to its assessment page. */
function Assessments({ assessments, tagline }: Pick<BookingContent, 'assessments' | 'tagline'>) {
  return (
    <section aria-label="Our assessments" className="mt-16 sm:mt-20 xl:u-mt-101">
      <SwipeRow label="Our assessments" labels={assessments.items.map((a) => oneLine(a.title))}>
        {assessments.items.map((item, i) => (
          <motion.article
            key={i}
            custom={i}
            variants={swipeCardVariants}
            className={cn(card, 'bg-brand-violet hover:shadow-[0_18px_40px_rgba(164,58,226,0.35)] xl:u-h-580 xl:u-pt-52')}
          >
            <h2 className={cardTitle}>
              <MultiLine text={item.title} always />
            </h2>
            <RichText value={item.body} breaks="none" className={cardBody} />
            {item.href ? (
              <Link href={item.href} className={cardLink}>
                {item.linkLabel || assessments.cta}
                <span className="sr-only"> about {oneLine(item.title)}</span>
                <LongArrow className={arrow} />
              </Link>
            ) : (
              <p className="mt-auto self-end pt-8 text-sm font-semibold xl:u-pt-30 xl:u-text-20">{assessments.soonLabel}</p>
            )}
          </motion.article>
        ))}
      </SwipeRow>
      {tagline && (
        <Reveal>
          <p className="mx-auto mt-8 w-[calc(100%-2.5rem)] text-center text-lg font-bold leading-snug text-brand-purple sm:w-[calc(100%-4rem)] xl:u-mt-40 xl:w-auto xl:u-text-30 xl:u-leading-40">
            {tagline}
          </p>
        </Reveal>
      )}
    </section>
  );
}

/** The Book an Assessment page; `content` is edited in the dashboard (Website content → Book an Assessment). */
export function BookingPage({ content }: { content: BookingContent }) {
  const { closing } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <Hero label={content.label} hero={content.hero} />
      <Options options={content.options} terms={content.terms} />
      <Help help={content.help} />
      <Assessments assessments={content.assessments} tagline={content.tagline} />
      <ClosingCta
        content={closing}
        variant="booking"
        colors={[STROKE_COLOURS[closing.strokeLeft], STROKE_COLOURS[closing.strokeRight]]}
        primaryHref={closing.primaryHref || ROUTES.conditions}
        secondaryHref={closing.secondaryHref || ROUTES.contact}
        paddingTop="xl:u-pt-79"
      />
    </div>
  );
}
