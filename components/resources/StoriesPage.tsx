'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { GradientHero } from '@/components/common/GradientHero';
import { LongArrow } from '@/components/common/LongArrow';
import { MultiLine } from '@/components/common/MultiLine';
import { SwipeRow, swipeCardSize, swipeCardVariants } from '@/components/about/SwipeRow';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ButtonLink } from '@/components/ui/button';
import { ClosingCta } from '@/components/home/ClosingCta';
import { container } from '@/components/home/homeStyles';
import { ROUTES } from '@/constants';
import { storyPath, type StoriesContent } from '@/lib/content/stories';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/common/RichText';

/** "Outcomes that matter": the violet card, heading, text and buttons on the left. */
function Outcomes({ outcomes }: { outcomes: StoriesContent['outcomes'] }) {
  return (
    <section aria-labelledby="outcomes-heading" className={cn(container, 'mt-12 sm:mt-16 xl:u-mt-97')}>
      <Reveal from="up" className="rounded-[2rem] bg-brand-violet px-7 py-10 text-white sm:px-12 sm:py-12 xl:u-rounded-50 xl:u-px-100 xl:u-pt-70 xl:u-pb-89">
        <Stagger stagger={0.12}>
          <StaggerItem>
            <h2 id="outcomes-heading" className={pageHeading}>
              {outcomes.title}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <RichText value={outcomes.body} breaks="desktop" className={cn(pageText, 'mt-5 xl:u-mt-26')} />
          </StaggerItem>
          <StaggerItem className="mt-8 flex flex-wrap gap-3 xl:u-mt-49 xl:u-gap-24">
            <ButtonLink href={ROUTES.book} variant="whitePurple">
              {outcomes.primaryCta}
            </ButtonLink>
            <ButtonLink href={ROUTES.contact} variant="outlineWhite">
              {outcomes.secondaryCta}
            </ButtonLink>
          </StaggerItem>
        </Stagger>
      </Reveal>
    </section>
  );
}

/** The story cards, three at a time: photo across the top, title, text and "Read More" on purple. */
export function Stories({ stories, className = 'mt-12 sm:mt-16 xl:u-mt-96' }: { stories: StoriesContent['stories']; className?: string }) {
  const plain = (t: string) => t.replace(/\s*\n\s*/g, ' ');
  return (
    <SwipeRow label="Stories" labels={stories.items.map((s) => plain(s.title))} desktopCarousel xlWidth="xl:u-w-1604" xlGap="xl:u-gap-16" dots="first" className={className}>
      {stories.items.map((story, i) => (
        <motion.article
          key={i}
          custom={i}
          variants={swipeCardVariants}
          className={cn(
            swipeCardSize,
            'group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-brand-purple text-white transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(108,6,154,0.3)]',
            'xl:u-h-648 xl:u-w-524 xl:u-rounded-30'
          )}
        >
          <div className="relative h-48 shrink-0 overflow-hidden sm:h-52 xl:u-h-294">
            {story.image?.src && (
              <Image
                src={story.image.src}
                alt={story.image.alt}
                fill
                sizes="(min-width: 1280px) 28vw, (min-width: 1024px) 33vw, 80vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            )}
          </div>
          <div className="flex flex-1 flex-col px-6 pb-6 pt-5 xl:u-pl-43 xl:u-pr-44 xl:u-pt-29 xl:u-pb-38">
            <h3 className="text-lg font-bold leading-snug xl:u-text-30 xl:u-leading-40">
              <MultiLine text={story.title} />
            </h3>
            <RichText value={story.body} breaks="none" className="mt-3 text-sm leading-relaxed xl:u-mt-19 xl:u-text-25 xl:u-leading-35" />
            <Link
              href={storyPath(story.slug)}
              className={cn(
                'mt-auto inline-flex items-center gap-4 self-end pt-6 text-sm font-semibold text-brand-coral xl:u-gap-18 xl:u-pt-20 xl:u-text-20',
                // The whole card is the link's target; the focus ring goes round the card.
                'after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-brand-violet'
              )}
            >
              {stories.cta}
              <span className="sr-only"> about {plain(story.title)}</span>
              <LongArrow className="w-12 transition-transform duration-300 ease-out group-hover:translate-x-1.5 xl:u-w-54" />
            </Link>
          </div>
        </motion.article>
      ))}
    </SwipeRow>
  );
}

/** The Stories & Impact page; `content` is edited in the dashboard (Website content → Resources › Stories & Impact). */
export function StoriesPage({ content }: { content: StoriesContent }) {
  const { hero, closing } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <GradientHero
        id="stories-heading"
        label={content.label}
        title={hero.title}
        body={hero.body}
        bodyWidth="xl:u-max-w-900"
        primary={{ label: hero.primaryCta, href: ROUTES.book }}
        secondary={{ label: hero.secondaryCta, href: ROUTES.contact }}
        image={hero.image}
        photoRises
        height={657}
        paddingBottom={98}
        imageClassName="ml-auto h-80 sm:h-[26rem] xl:bottom-0 xl:right-0 xl:u-h-767"
        swirlClassName="xl:u-left-919 xl:u-top-23 xl:u-w-851"
      />
      <Outcomes outcomes={content.outcomes} />
      <Stories stories={content.stories} />
      <ClosingCta content={closing} variant="condition" colors={[STROKE_COLOURS[closing.strokeLeft], STROKE_COLOURS[closing.strokeRight]]} />
    </div>
  );
}
