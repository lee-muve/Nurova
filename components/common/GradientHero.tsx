'use client';

import Image from 'next/image';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { MultiLine } from '@/components/common/MultiLine';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { ButtonLink } from '@/components/ui/button';
import { Swirl, type SwirlShape } from '@/components/home/Decorations';
import { container, gradient } from '@/components/home/homeStyles';
import type { Photo } from '@/lib/content/fields';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/common/RichText';

const TONES = {
  /** The coral-to-purple brand gradient (Right to Choose, Support). */
  gradient,
  /** Flat violet (the individual support service pages). */
  violet: 'bg-brand-violet',
  /** Flat coral (For Professionals). */
  coral: 'bg-brand-coral',
} as const;

/**
 * The coral label, then the card (762 design px tall) with the heading, text
 * and two buttons on the left and a cut-out photo on the right. From `xl` up
 * the heading sits at a fixed height and the buttons at the bottom, as in the
 * designs, however long the text. Where the photo sits differs per design, so
 * the page passes its box classes; below `xl` it sits under the text.
 *
 * The background and swirl are clipped to the card's rounded shape on their
 * own layer, so with `photoRises` the photo can stand above the card's top
 * edge (the person's head over the white page) without being cut off.
 */
export function GradientHero({
  id,
  label,
  title,
  body,
  bodyWidth,
  primary,
  secondary,
  image,
  imageClassName,
  tone = 'gradient',
  photoRises = false,
  cardClassName,
  titleClassName,
  bodyGap = 'xl:u-mt-21',
  height = 762,
  paddingTop = 88,
  paddingBottom = 91,
  swirlClassName = 'xl:u-left-860 xl:u-top-0 xl:u-w-940',
  swirlShape = 'swirl',
}: {
  /** The heading's id. */
  id: string;
  label: string;
  title: string;
  body: string;
  /** Max width of the text from `xl` up, e.g. `xl:u-max-w-660`. */
  bodyWidth: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  image: Photo | null;
  /** The photo's box: its size and position. Its height sets the photo's size. */
  imageClassName: string;
  tone?: keyof typeof TONES;
  /** Let the photo extend above the card from `xl` up. */
  photoRises?: boolean;
  /** Extra classes for the card, e.g. a square corner where the photo runs into it. */
  cardClassName?: string;
  /** The heading's size and line height from `xl` up, replacing the usual 90/115, where a design differs. */
  titleClassName?: string;
  /** Space between the heading and the text from `xl` up. */
  bodyGap?: string;
  /** The card's height, the space above the heading and the space below the buttons from `xl` up, in design px. */
  height?: number;
  paddingTop?: number;
  paddingBottom?: number;
  /** The swirl's box from `xl` up, measured from each design. */
  swirlClassName?: string;
  /** A line traced for this page's card instead of the usual swirl (size it to the card). */
  swirlShape?: SwirlShape;
}) {
  return (
    <section aria-labelledby={id} className={cn(container, 'mt-4 xl:u-mt-124')}>
      <PageLabel>{label}</PageLabel>
      <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-39">
        <div
          className={cn(
            'relative isolate flex flex-col overflow-hidden rounded-[2rem] text-white xl:h-[calc(var(--u)*var(--card-h))] xl:flex-row xl:u-rounded-50',
            photoRises && 'xl:overflow-visible',
            cardClassName
          )}
          style={{ '--card-h': height } as React.CSSProperties}
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
            <div className={cn('absolute inset-0', TONES[tone])} />
            <Swirl shape={swirlShape} opacity={swirlShape === 'swirl' ? undefined : 0.3} strokeWidth={swirlShape === 'swirl' ? undefined : 30} delay={0.9} className={cn('left-[30%] top-[-3%] w-[100%] sm:left-[42%] sm:w-[70%]', swirlClassName)} />
          </div>

          <Stagger
            onLoad
            delay={0.4}
            stagger={0.15}
            className="relative z-10 flex flex-col px-7 pb-10 pt-12 sm:px-12 sm:pb-14 sm:pt-16 xl:u-pl-100 xl:u-pr-0 xl:pt-[calc(var(--u)*var(--card-pt))] xl:pb-[calc(var(--u)*var(--card-pb))]"
            style={{ '--card-pt': paddingTop, '--card-pb': paddingBottom } as React.CSSProperties}
          >
            <StaggerItem>
              <h1 id={id} className={titleClassName ? cn(pageHeading.replace('xl:u-text-90', '').replace('xl:u-leading-115', ''), titleClassName) : pageHeading}>
                <MultiLine text={title} />
              </h1>
            </StaggerItem>
            <StaggerItem>
              <RichText value={body} breaks="desktop" className={cn(pageText, 'mt-5 max-w-xl xl:max-w-none', bodyGap, bodyWidth)} />
            </StaggerItem>
            <StaggerItem className="mt-8 flex flex-wrap gap-3 xl:mt-auto xl:u-gap-24">
              {primary.label && (
                <ButtonLink href={primary.href} variant="whitePurple">
                  {primary.label}
                </ButtonLink>
              )}
              {secondary.label && (
                <ButtonLink href={secondary.href} variant="outlineWhite">
                  {secondary.label}
                </ButtonLink>
              )}
            </StaggerItem>
          </Stagger>

          {image?.src && (
            <Reveal onLoad from="up" delay={0.5} className={cn('pointer-events-none relative w-fit xl:absolute xl:mx-0', imageClassName)}>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width || 800}
                height={image.height || 800}
                priority
                sizes="(min-width: 1280px) 60vw, 90vw"
                className="h-full w-auto object-contain object-bottom"
              />
            </Reveal>
          )}
        </div>
      </Reveal>
    </section>
  );
}
