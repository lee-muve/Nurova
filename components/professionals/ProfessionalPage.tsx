'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { MultiLine } from '@/components/common/MultiLine';
import { SplitHero } from '@/components/common/SplitHero';
import { pageText } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ButtonLink, type ButtonVariant } from '@/components/ui/button';
import { ClosingCta } from '@/components/home/ClosingCta';
import { container, sectionHeading } from '@/components/home/homeStyles';
import { ROUTES } from '@/constants';
import type { ProfessionalCardTone, ProfessionalHeroTone, ProfessionalPageContent } from '@/lib/content/professionals';
import { cn } from '@/lib/utils';

// ── Colours, sampled from the designs ──────────────────────────────────────

/** The hero cards are all pale, with purple text and buttons. */
const HERO_TONES: Record<ProfessionalHeroTone, string> = {
  blush: 'bg-[#ffd6d6] text-brand-purple',
  pink: 'bg-brand-pink text-brand-purple',
  lilac: 'bg-[#deb0fa] text-brand-purple',
  salmon: 'bg-[#fc8e8f] text-brand-purple',
};

const CARD_TONES: Record<ProfessionalCardTone, { card: string; primary: ButtonVariant; secondary: ButtonVariant }> = {
  coral: { card: 'bg-brand-coral text-white', primary: 'purple', secondary: 'outlineWhite' },
  purple: { card: 'bg-brand-purple text-white', primary: 'coral', secondary: 'outlineWhite' },
  violet: { card: 'bg-brand-violet text-white', primary: 'coral', secondary: 'outlineWhite' },
  lilac: { card: 'bg-[#deb0fa] text-brand-purple', primary: 'purple', secondary: 'outlinePurple' },
};

/** The centred card under the hero: heading, text and the same two buttons. */
function InfoCard({ content }: { content: ProfessionalPageContent }) {
  const t = CARD_TONES[content.card.tone];
  return (
    <section aria-labelledby="professional-card-heading" className={cn(container, 'mt-12 sm:mt-16 xl:u-mt-101')}>
      <Reveal from="up" className={cn(t.card, 'rounded-[2rem] px-6 py-10 text-center sm:px-12 sm:py-12 xl:u-rounded-50 xl:u-px-40 xl:u-pt-77 xl:u-pb-75')}>
        <Stagger stagger={0.12}>
          <StaggerItem>
            <h2 id="professional-card-heading" className={sectionHeading}>
              {content.card.title}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className={cn(pageText, 'mx-auto mt-5 max-w-4xl xl:u-mt-37 xl:max-w-none')}>
              <MultiLine text={content.card.body} />
            </p>
          </StaggerItem>
          <StaggerItem className="mt-8 flex flex-wrap justify-center gap-3 xl:u-mt-55 xl:u-gap-24">
            <ButtonLink href={content.links.primary} variant={t.primary}>
              {content.hero.primaryCta}
            </ButtonLink>
            <ButtonLink href={content.links.secondary} variant={t.secondary}>
              {content.hero.secondaryCta}
            </ButtonLink>
          </StaggerItem>
        </Stagger>
      </Reveal>
    </section>
  );
}

/**
 * A For Professionals audience page (Schools, Employers, Local Authorities, GP
 * Referrals). `content` is edited in the dashboard (Website content → For
 * Professionals › …).
 */
export function ProfessionalPage({ content }: { content: ProfessionalPageContent }) {
  const { hero, closing } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <SplitHero
        id="professional-heading"
        label={content.label}
        title={hero.title}
        body={hero.body}
        image={hero.image}
        cardClassName={HERO_TONES[hero.tone]}
        primary={{ label: hero.primaryCta, href: content.links.primary, variant: 'purple' }}
        secondary={{ label: hero.secondaryCta, href: content.links.secondary, variant: 'outlinePurple' }}
        bodyWidth="xl:u-max-w-840"
        titleLeading="xl:u-leading-113"
        bodyGap="xl:u-mt-22"
        buttonGap="xl:u-mt-63"
      />
      <InfoCard content={content} />
      <ClosingCta
        content={closing}
        variant="support"
        colors={[STROKE_COLOURS[closing.strokeLeft], STROKE_COLOURS[closing.strokeRight]]}
        primaryHref={ROUTES.contact}
        paddingTop="xl:u-pt-95"
      />
    </div>
  );
}
