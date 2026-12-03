'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { GradientHero } from '@/components/common/GradientHero';
import { SplitHero } from '@/components/common/SplitHero';
import { SplitFeature } from '@/components/common/SplitFeature';
import { FaqAccordion } from '@/components/common/FaqAccordion';
import { LongArrow } from '@/components/common/LongArrow';
import { MultiLine } from '@/components/common/MultiLine';
import { RichText } from '@/components/common/RichText';
import { SwipeRow, swipeCardSize, swipeCardVariants } from '@/components/about/SwipeRow';
import { pageText } from '@/components/about/aboutStyles';
import { FAQ_COLOURS, STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ChatForm } from '@/components/contact/ContactPage';
import { ClosingCta } from '@/components/home/ClosingCta';
import { BrushUnderline } from '@/components/home/Decorations';
import { bodyText, container, gradient, sectionHeading } from '@/components/home/homeStyles';
import { ButtonLink, type ButtonVariant } from '@/components/ui/button';
import { DEFAULT_CONTACT } from '@/lib/content/contact';
import type { FaqTone, StrokeTone } from '@/lib/content/assessments';
import type { Photo } from '@/lib/content/fields';
import type { Block, BlockKind, ButtonContent } from '@/lib/content/blocks';
import { toPlainText } from '@/lib/content/rich-text';
import { cn } from '@/lib/utils';

/*
 * Draws a built page's sections, using the site's own components so built
 * pages match the rest of the site. Used by the public page and the builder's
 * live preview. Blocks are stored loosely (they come from the database), so
 * each one reads its fields defensively.
 */

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const btn = (v: unknown): ButtonContent => {
  const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
  return { label: str(o.label).trim(), href: str(o.href).trim() || '/contact' };
};
const photoOf = (v: unknown): Photo | null => {
  const o = v && typeof v === 'object' ? (v as Record<string, unknown>) : null;
  return o && str(o.src) ? { src: str(o.src), alt: str(o.alt), width: Number(o.width) || 0, height: Number(o.height) || 0 } : null;
};

/** Two buttons in a row; empty ones are left out. */
function Buttons({ primary, secondary, variants, className }: { primary: ButtonContent; secondary: ButtonContent; variants: [ButtonVariant, ButtonVariant]; className?: string }) {
  if (!primary.label && !secondary.label) return null;
  return (
    <div className={cn('mt-8 flex flex-wrap gap-3 xl:u-mt-44 xl:u-gap-24', className)}>
      {primary.label && (
        <ButtonLink href={primary.href} variant={variants[0]}>
          {primary.label}
        </ButtonLink>
      )}
      {secondary.label && (
        <ButtonLink href={secondary.href} variant={variants[1]}>
          {secondary.label}
        </ButtonLink>
      )}
    </div>
  );
}

const PHOTO_HERO_TONES: Record<string, { card: string; buttons: [ButtonVariant, ButtonVariant] }> = {
  lilac: { card: 'bg-[#deb0fa] text-brand-purple', buttons: ['purple', 'outlinePurple'] },
  blush: { card: 'bg-[#ffd6d6] text-brand-purple', buttons: ['purple', 'outlinePurple'] },
  pink: { card: 'bg-brand-pink text-brand-purple', buttons: ['purple', 'outlinePurple'] },
  salmon: { card: 'bg-[#fc8e8f] text-brand-purple', buttons: ['purple', 'outlinePurple'] },
  violet: { card: 'bg-brand-violet text-white', buttons: ['whitePurple', 'outlineWhite'] },
  purple: { card: 'bg-brand-purple text-white', buttons: ['whitePurple', 'outlineWhite'] },
  coral: { card: 'bg-brand-coral text-white', buttons: ['whitePurple', 'outlineWhite'] },
};

const CARD_TONES: Record<string, { card: string; buttons: [ButtonVariant, ButtonVariant] }> = {
  coral: { card: 'bg-brand-coral text-white', buttons: ['purple', 'outlineWhite'] },
  purple: { card: 'bg-brand-purple text-white', buttons: ['coral', 'outlineWhite'] },
  violet: { card: 'bg-brand-violet text-white', buttons: ['coral', 'outlineWhite'] },
  lilac: { card: 'bg-[#deb0fa] text-brand-purple', buttons: ['purple', 'outlinePurple'] },
  gradient: { card: cn(gradient, 'text-white'), buttons: ['whitePurple', 'outlineWhite'] },
};

const ROW_TONES: Record<string, { card: string; link: string }> = {
  coral: { card: 'bg-brand-coral text-white', link: 'text-white' },
  purple: { card: 'bg-brand-purple text-white', link: 'text-brand-coral' },
  violet: { card: 'bg-brand-violet text-white', link: 'text-white' },
  lilac: { card: 'bg-[#deb0fa] text-brand-purple', link: 'text-brand-purple' },
};

const HEADING_COLOURS: Record<string, string> = { purple: 'text-brand-purple', violet: 'text-brand-violet', coral: 'text-brand-coral' };
const IMAGE_HEIGHTS: Record<string, string> = { short: 'h-56 sm:h-72 xl:u-h-380', medium: 'h-72 sm:h-96 xl:u-h-560', tall: 'h-96 sm:h-[32rem] xl:u-h-760' };
const CLOSING_STYLE_VARIANT = { spiralSquiggle: 'support', squiggleSpiral: 'hub', waves: 'team' } as const;

/** One block. `id` makes its heading ids unique on the page. */
function BlockView({ block, id }: { block: Block; id: string }) {
  const b = block as Record<string, unknown>;
  switch (block.kind as BlockKind) {
    case 'hero':
      return (
        <GradientHero
          id={`${id}-heading`}
          label={str(b.label)}
          title={str(b.title)}
          body={str(b.body)}
          bodyWidth="xl:u-max-w-820"
          primary={btn(b.primary)}
          secondary={btn(b.secondary)}
          image={photoOf(b.image)}
          imageClassName="mx-auto h-80 sm:h-[26rem] xl:bottom-0 xl:u-right-40 xl:u-h-700"
        />
      );
    case 'photoHero': {
      const t = PHOTO_HERO_TONES[str(b.tone)] ?? PHOTO_HERO_TONES.lilac;
      return (
        <SplitHero
          id={`${id}-heading`}
          label={str(b.label)}
          title={str(b.title)}
          body={str(b.body)}
          image={photoOf(b.image)}
          cardClassName={t.card}
          primary={{ ...btn(b.primary), variant: t.buttons[0] }}
          secondary={{ ...btn(b.secondary), variant: t.buttons[1] }}
        />
      );
    }
    case 'text': {
      const left = b.align === 'left';
      return (
        <section aria-labelledby={`${id}-heading`} className={cn(container, left ? 'text-left xl:u-pl-100' : 'text-center', 'text-brand-purple')}>
          <Stagger stagger={0.12}>
            <StaggerItem>
              <h2 id={`${id}-heading`} className={cn(sectionHeading, HEADING_COLOURS[str(b.colour)] ?? 'text-brand-purple')}>
                <MultiLine text={str(b.title)} />
              </h2>
            </StaggerItem>
            <StaggerItem>
              <RichText value={str(b.body)} breaks="desktop" className={cn(pageText, 'mt-5 max-w-3xl xl:u-mt-25 xl:u-max-w-1300', !left && 'mx-auto')} />
            </StaggerItem>
            <StaggerItem>
              <Buttons primary={btn(b.primary)} secondary={btn(b.secondary)} variants={['violet', 'outlinePurple']} className={cn(!left && 'justify-center')} />
            </StaggerItem>
          </Stagger>
        </section>
      );
    }
    case 'article':
      return (
        <section aria-labelledby={str(b.title) ? `${id}-heading` : undefined} className={cn(container, 'text-brand-purple')}>
          <Reveal from="up" className="max-w-4xl xl:u-max-w-1300 xl:u-pl-100">
            {str(b.title) && (
              <h2 id={`${id}-heading`} className={sectionHeading}>
                {str(b.title)}
              </h2>
            )}
            <RichText value={str(b.body)} className={cn(pageText, str(b.title) && 'mt-6 xl:u-mt-30', '[&_h2]:text-[1.4em] [&_h2]:text-brand-violet')} />
          </Reveal>
        </section>
      );
    case 'card': {
      const t = CARD_TONES[str(b.tone)] ?? CARD_TONES.violet;
      const left = b.align === 'left';
      return (
        <section aria-labelledby={`${id}-heading`} className={container}>
          <Reveal from="up" className={cn(t.card, 'rounded-[2rem] px-7 py-10 sm:px-12 sm:py-12 xl:u-rounded-50 xl:u-px-100 xl:u-py-72', left ? 'text-left' : 'text-center')}>
            <h2 id={`${id}-heading`} className={sectionHeading}>
              <MultiLine text={str(b.title)} />
            </h2>
            <RichText value={str(b.body)} breaks="desktop" className={cn(pageText, 'mt-5 xl:u-mt-30', !left && 'mx-auto max-w-4xl xl:u-max-w-1400')} />
            <Buttons primary={btn(b.primary)} secondary={btn(b.secondary)} variants={t.buttons} className={cn(!left && 'justify-center')} />
          </Reveal>
        </section>
      );
    }
    case 'quote':
      return (
        <section className={cn(container, 'text-center')}>
          <Reveal from="up">
            <blockquote>
              <p className={cn(sectionHeading, 'text-brand-purple')}>
                <MultiLine text={str(b.text)} />
              </p>
              {str(b.name) && <footer className={cn(bodyText, 'mt-4 font-semibold text-brand-violet xl:u-mt-20')}>{str(b.name)}</footer>}
            </blockquote>
            <BrushUnderline className="relative mx-auto mt-2 block w-[min(100%,20rem)] sm:w-[min(100%,26rem)] xl:u-mt-10 xl:u-w-490" />
          </Reveal>
        </section>
      );
    case 'imageText': {
      const cta = btn(b.cta);
      return <SplitFeature id={`${id}-heading`} title={str(b.title)} body={str(b.body)} image={photoOf(b.image)} cta={cta} />;
    }
    case 'cards': {
      const items = (Array.isArray(b.items) ? b.items : []) as Record<string, unknown>[];
      const t = ROW_TONES[str(b.tone)] ?? ROW_TONES.coral;
      return (
        <section aria-labelledby={str(b.title) ? `${id}-heading` : undefined}>
          {(str(b.title) || toPlainText(str(b.body))) && (
            <Stagger stagger={0.12} className={cn(container, 'text-center text-brand-purple')}>
              {str(b.title) && (
                <StaggerItem>
                  <h2 id={`${id}-heading`} className={sectionHeading}>
                    <MultiLine text={str(b.title)} />
                  </h2>
                </StaggerItem>
              )}
              <StaggerItem>
                <RichText value={str(b.body)} breaks="desktop" className={cn(pageText, 'mx-auto mt-5 max-w-3xl xl:u-mt-25 xl:u-max-w-1300')} />
              </StaggerItem>
            </Stagger>
          )}
          <SwipeRow label={toPlainText(str(b.title)) || 'Cards'} labels={items.map((c) => toPlainText(str(c.title)))} desktopCarousel className="mt-6 xl:u-mt-40">
            {items.map((card, i) => {
              const image = photoOf(card.image);
              const link = str(card.linkLabel).trim();
              return (
                <motion.article
                  key={i}
                  custom={i}
                  variants={swipeCardVariants}
                  className={cn(
                    swipeCardSize,
                    t.card,
                    'group relative flex min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(108,6,154,0.25)]',
                    'xl:u-min-h-520 xl:u-w-472 xl:u-rounded-30'
                  )}
                >
                  {image && (
                    <div className="relative h-48 shrink-0 overflow-hidden xl:u-h-260">
                      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 25vw, 80vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                    </div>
                  )}
                  <div className={cn('flex flex-1 flex-col p-7 xl:u-px-46 xl:u-pb-36', image ? 'xl:u-pt-30' : 'xl:u-pt-52')}>
                    <h3 className={cn('font-bold leading-[1.05] break-words', image ? 'text-2xl xl:u-text-32 xl:u-leading-38' : 'text-[clamp(1.6rem,8vw,2rem)] xl:u-text-50 xl:u-leading-50')}>
                      <MultiLine text={str(card.title)} always />
                    </h3>
                    <RichText value={str(card.body)} className="mt-3 text-base leading-snug xl:u-mt-16 xl:u-text-25 xl:u-leading-35" />
                    {link && (
                      <Link
                        href={str(card.href) || '/contact'}
                        className={cn(
                          'mt-auto inline-flex items-center gap-4 self-end pt-8 text-sm font-semibold xl:u-gap-18 xl:u-pt-30 xl:u-text-20',
                          t.link,
                          'after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-brand-violet'
                        )}
                      >
                        {link}
                        <span className="sr-only"> about {toPlainText(str(card.title))}</span>
                        <LongArrow className="w-12 transition-transform duration-300 ease-out group-hover:translate-x-1.5 xl:u-w-54" />
                      </Link>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </SwipeRow>
        </section>
      );
    }
    case 'image': {
      const image = photoOf(b.image);
      if (!image) return null;
      return (
        <figure className={container}>
          <Reveal from="zoom" className={cn('relative overflow-hidden rounded-[2rem] xl:u-rounded-50', IMAGE_HEIGHTS[str(b.height)] ?? IMAGE_HEIGHTS.medium)}>
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 90vw, 100vw" className="object-cover" />
          </Reveal>
          {str(b.caption) && <figcaption className={cn(bodyText, 'mt-3 text-center text-brand-purple xl:u-mt-16')}>{str(b.caption)}</figcaption>}
        </figure>
      );
    }
    case 'faq': {
      const c = FAQ_COLOURS[str(b.tone) as FaqTone] ?? FAQ_COLOURS.coral;
      const items = ((Array.isArray(b.items) ? b.items : []) as Record<string, unknown>[]).map((q) => ({ question: str(q.question), answer: str(q.answer) }));
      const cta = btn(b.cta);
      return (
        <section aria-labelledby={`${id}-heading`} className={container}>
          <Reveal from="up" className={cn(c.card, 'rounded-[2rem] px-6 py-10 sm:px-12 sm:py-12 xl:u-rounded-50 xl:u-px-100 xl:u-pt-62 xl:u-pb-58')}>
            <h2 id={`${id}-heading`} className="text-[2.2rem] font-bold leading-tight sm:text-6xl xl:u-text-90 xl:u-leading-100">
              {str(b.title)}
            </h2>
            <FaqAccordion items={items} bar={c.bar} answer={c.answer} className="mt-6 xl:u-mt-50" />
            {cta.label && (
              <ButtonLink href={cta.href} variant={c.cta} className="mt-7 xl:u-mt-44">
                {cta.label}
              </ButtonLink>
            )}
          </Reveal>
        </section>
      );
    }
    case 'form':
      return (
        <div className={cn(container, 'xl:u-w-1619')}>
          <ChatForm form={{ ...DEFAULT_CONTACT.form, title: str(b.title) || DEFAULT_CONTACT.form.title, body: str(b.body) }} />
        </div>
      );
    case 'closing': {
      const primary = btn(b.primary);
      const secondary = btn(b.secondary);
      const left = STROKE_COLOURS[str(b.strokeLeft) as StrokeTone] ?? STROKE_COLOURS.pink;
      const right = STROKE_COLOURS[str(b.strokeRight) as StrokeTone] ?? STROKE_COLOURS.pink;
      return (
        <ClosingCta
          content={{ title: str(b.title), body: str(b.body), primaryCta: primary.label, secondaryCta: secondary.label }}
          variant={CLOSING_STYLE_VARIANT[str(b.style) as keyof typeof CLOSING_STYLE_VARIANT] ?? 'support'}
          colors={[left, right]}
          primaryHref={primary.href}
          secondaryHref={secondary.href}
        />
      );
    }
    default:
      return null;
  }
}

/** Blocks that start at the top of the page with their own spacing. */
const TOPS: string[] = ['hero', 'photoHero'];

/**
 * A built page's blocks with the site's spacing between them. In the
 * builder's preview, `selected` outlines one block and `onSelect` lets a click
 * on a block open its settings.
 */
export function PageBlocks({ blocks, selected, onSelect }: { blocks: Block[]; selected?: number | null; onSelect?: (index: number) => void }) {
  const shown = blocks.map((block, index) => ({ block, index })).filter(({ block }) => !block.hidden);
  const last = shown.at(-1)?.block;
  return (
    <div className={cn('flex w-full flex-col overflow-x-clip', last && last.kind !== 'closing' && 'pb-16 xl:u-pb-101')}>
      {shown.map(({ block, index }, position) => {
        // Heroes and the closing section bring their own spacing; everything else sits 100 design px below the section above.
        const spacing = TOPS.includes(block.kind) || block.kind === 'closing' ? '' : position === 0 ? 'mt-4 xl:u-mt-124' : 'mt-14 sm:mt-16 xl:u-mt-100';
        return (
          <div
            key={index}
            data-block={index}
            onClickCapture={onSelect ? () => onSelect(index) : undefined}
            className={cn(
              spacing,
              onSelect && 'relative cursor-pointer outline-2 -outline-offset-2 outline-transparent transition-[outline-color] hover:outline-brand-violet/50',
              onSelect && selected === index && 'outline-brand-violet! outline-dashed'
            )}
          >
            <BlockView block={block} id={`block-${index}`} />
          </div>
        );
      })}
    </div>
  );
}
