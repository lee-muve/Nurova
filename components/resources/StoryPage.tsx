'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Reveal } from '@/components/motion/Reveal';
import { PageLabel } from '@/components/about/PageLabel';
import { SwipeRow, swipeCardSize, swipeCardVariants } from '@/components/about/SwipeRow';
import { pageText } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ClosingCta } from '@/components/home/ClosingCta';
import { container, sectionHeading } from '@/components/home/homeStyles';
import type { StoriesContent, Story } from '@/lib/content/stories';
import { cn } from '@/lib/utils';
import { Stories } from './StoriesPage';

/** "2026-12-01" → "01 December 2026"; anything else is shown as typed. */
function formatDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return value;
  const date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** The label, author and date in a row, then the title and the wide photo. */
function Header({ label, story }: { label: string; story: Story }) {
  return (
    <section aria-labelledby="story-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-brand-purple sm:text-lg xl:grid xl:grid-cols-[1fr_auto_1fr] xl:u-text-30">
        <PageLabel>{label}</PageLabel>
        <Reveal onLoad from="up" delay={0.15}>
          <p>
            <span className="font-bold">Author</span> {story.author}
          </p>
        </Reveal>
        <Reveal onLoad from="up" delay={0.2} className="xl:justify-self-end">
          <p>
            <span className="font-bold">Date</span> <time dateTime={story.date}>{formatDate(story.date)}</time>
          </p>
        </Reveal>
      </div>
      <Reveal onLoad from="up" delay={0.25}>
        <h1 id="story-heading" className={cn(sectionHeading, 'mt-6 text-brand-purple xl:u-mt-71')}>
          {story.title.replace(/\s*\n\s*/g, ' ')}
        </h1>
      </Reveal>
      {story.banner?.src && (
        <Reveal onLoad from="zoom" delay={0.35} className="relative mt-6 h-56 overflow-hidden rounded-[2rem] sm:h-80 xl:u-mt-35 xl:u-h-464 xl:u-rounded-50">
          <Image src={story.banner.src} alt={story.banner.alt} fill priority sizes="(min-width: 1280px) 90vw, 100vw" className="object-cover" />
        </Reveal>
      )}
    </section>
  );
}

/**
 * The story text. From `lg` up it scrolls in a box with the pink and coral
 * scrollbar, as on the FAQs page; on smaller screens it runs down the page.
 */
function Article({ text }: { text: string }) {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return (
    <Reveal from="up" className={cn(container, 'mt-8 xl:u-mt-41')}>
      <div className="faq-scrollbar text-brand-purple lg:max-h-[26rem] lg:overflow-y-auto lg:pr-8 xl:max-h-none xl:u-ml-100 xl:u-h-410 xl:u-w-1576 xl:u-pr-80">
        {paragraphs.map((p, i) => (
          <p key={i} className={cn(pageText, 'whitespace-pre-line', i > 0 && 'mt-6 xl:u-mt-45')}>
            {p}
          </p>
        ))}
      </div>
    </Reveal>
  );
}

/** Photos under the story, three at a time. */
function Gallery({ photos, title }: { photos: Story['gallery']; title: string }) {
  const items = photos.filter((p) => p?.src);
  if (!items.length) return null;
  return (
    <SwipeRow
      label={`Photos from ${title}`}
      labels={items.map((p, i) => p.alt || `Photo ${i + 1}`)}
      desktopCarousel
      xlWidth="xl:u-w-1450"
      xlGap="xl:u-gap-20"
      dots="first"
      dotsGap="xl:u-mt-24"
      className="mt-10 xl:u-mt-74"
    >
      {items.map((p, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={swipeCardVariants}
          className={cn(swipeCardSize, 'relative aspect-[470/263] overflow-hidden rounded-[1.5rem] xl:u-h-263 xl:u-w-470 xl:u-rounded-30')}
        >
          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 80vw" className="object-cover" />
        </motion.div>
      ))}
    </SwipeRow>
  );
}

/** A story's own page; it's edited with the stories on the Stories & Impact page in the dashboard. */
export function StoryPage({ content, story }: { content: StoriesContent; story: Story }) {
  const { closing } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <Header label={content.label} story={story} />
      <Article text={story.article} />
      <Gallery photos={story.gallery} title={story.title.replace(/\s*\n\s*/g, ' ')} />
      <Stories stories={content.stories} className="mt-14 sm:mt-16 xl:u-mt-107" />
      <ClosingCta content={closing} variant="condition" colors={[STROKE_COLOURS[closing.strokeLeft], STROKE_COLOURS[closing.strokeRight]]} />
    </div>
  );
}
