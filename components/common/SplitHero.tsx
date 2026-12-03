'use client';

import Image from 'next/image';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { MultiLine } from '@/components/common/MultiLine';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { ButtonLink, type ButtonVariant } from '@/components/ui/button';
import { container } from '@/components/home/homeStyles';
import type { Photo } from '@/lib/content/fields';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/common/RichText';

/** The design's card height, in design px; the photo fills it at its own shape. */
const HERO_HEIGHT = 762;

interface HeroButton {
  label: string;
  href: string;
  variant: ButtonVariant;
}

/**
 * The coral label, then a coloured card with the heading, text and buttons on
 * the left and the photo filling the right at its own shape (condition pages,
 * For Professionals pages). On smaller screens the photo sits under the text.
 */
export function SplitHero({
  id,
  label,
  title,
  body,
  image,
  cardClassName,
  primary,
  secondary,
  bodyWidth = 'xl:u-max-w-820',
  titleLeading = 'xl:u-leading-115',
  bodyGap = 'xl:u-mt-26',
  buttonGap = 'xl:u-mt-55',
}: {
  /** The heading's id. */
  id: string;
  label: string;
  title: string;
  body: string;
  image: Photo | null;
  /** The card's background and text colour. */
  cardClassName: string;
  primary: HeroButton;
  secondary: HeroButton;
  /** Max width of the text from `xl` up. */
  bodyWidth?: string;
  /** Line height of the heading from `xl` up (the designs differ slightly). */
  titleLeading?: string;
  /** Space between the heading and the text from `xl` up. */
  bodyGap?: string;
  /** Space between the text and the buttons from `xl` up. */
  buttonGap?: string;
}) {
  // Width of the photo at the card's height, in design px.
  const photoWidth = image?.src ? Math.round((HERO_HEIGHT * (image.width || 1)) / (image.height || 1)) : 0;

  return (
    <section aria-labelledby={id} className={cn(container, 'mt-4 xl:u-mt-124')}>
      <PageLabel>{label}</PageLabel>
      <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-37">
        <div className={cn(cardClassName, 'relative flex flex-col overflow-hidden rounded-[2rem] xl:u-h-762 xl:flex-row xl:items-center xl:u-rounded-50')}>
          <Stagger
            onLoad
            delay={0.4}
            stagger={0.15}
            className="relative px-7 pb-10 pt-12 sm:px-12 sm:pb-14 sm:pt-16 xl:w-[var(--text-w)] xl:u-pl-100 xl:u-pr-40 xl:py-0"
            style={{ '--text-w': `calc(var(--u) * ${1720 - photoWidth})` } as React.CSSProperties}
          >
            <StaggerItem>
              <h1 id={id} className={cn(pageHeading.replace('xl:u-leading-115', titleLeading))}>
                <MultiLine text={title} />
              </h1>
            </StaggerItem>
            <StaggerItem>
              <RichText value={body} breaks="desktop" className={cn(pageText, 'mt-5', bodyGap, bodyWidth)} />
            </StaggerItem>
            <StaggerItem className={cn('mt-8 flex flex-wrap gap-3 xl:u-gap-24', buttonGap)}>
              {primary.label && (
                <ButtonLink href={primary.href} variant={primary.variant}>
                  {primary.label}
                </ButtonLink>
              )}
              {secondary.label && (
                <ButtonLink href={secondary.href} variant={secondary.variant}>
                  {secondary.label}
                </ButtonLink>
              )}
            </StaggerItem>
          </Stagger>

          {image?.src && (
            <Reveal
              onLoad
              from="right"
              delay={0.3}
              className="relative h-80 w-full shrink-0 overflow-hidden rounded-[2rem] sm:h-[28rem] xl:ml-auto xl:h-full xl:w-[var(--photo-w)] xl:u-rounded-50"
              style={{ '--photo-w': `calc(var(--u) * ${photoWidth})` } as React.CSSProperties}
            >
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1280px) 40vw, 100vw" className="object-cover" />
            </Reveal>
          )}
        </div>
      </Reveal>
    </section>
  );
}
