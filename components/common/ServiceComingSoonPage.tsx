'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { RichText } from '@/components/common/RichText';
import { Swirl } from '@/components/home/Decorations';
import { container, gradient } from '@/components/home/homeStyles';
import { ButtonLink } from '@/components/ui/button';
import { ROUTES } from '@/constants';
import type { ServiceComingSoon } from '@/lib/content/service-coming-soon';
import { cn } from '@/lib/utils';

/**
 * Shown in place of a service page while its “Service Coming Soon” switch is
 * on in the dashboard: the service’s label, then one card with the heading,
 * text and a button to get in touch.
 */
export function ServiceComingSoonPage({ content }: { content: ServiceComingSoon }) {
  return (
    <div className="flex w-full flex-col overflow-x-clip pb-16 xl:u-pb-101">
      <section aria-labelledby="coming-soon-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
        <PageLabel>{content.label}</PageLabel>
        <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-39">
          <div className="relative isolate overflow-hidden rounded-[2rem] px-6 pb-14 pt-16 text-center text-white sm:px-12 sm:pb-20 sm:pt-24 xl:u-rounded-50 xl:u-pl-100 xl:u-pr-142 xl:u-pt-144 xl:u-pb-103">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              {/* The site gradient, mirrored (purple top left, coral top right) and stretched to the card, warmed with coral. */}
              <div className={cn('absolute inset-0 -scale-x-100', gradient, 'bg-[length:100%_100%]')} />
              <div className="absolute inset-0 bg-brand-coral opacity-30" />
              <Swirl shape="coming-soon" strokeWidth={34} opacity={0.3} delay={0.9} className="z-[1] left-[-40%] top-0 w-[200%] sm:left-[-20%] sm:w-[150%] xl:inset-0 xl:w-full" />
            </div>
            <Stagger onLoad delay={0.4} stagger={0.15}>
              <StaggerItem>
                <h1 id="coming-soon-heading" className={pageHeading}>
                  {content.title}
                </h1>
              </StaggerItem>
              <StaggerItem>
                <RichText value={content.body} breaks="none" className={cn(pageText, 'mx-auto mt-5 max-w-2xl xl:u-mt-16 xl:u-max-w-780')} />
              </StaggerItem>
              {content.cta && (
                <StaggerItem className="mt-8 flex justify-center xl:u-mt-55">
                  <ButtonLink href={content.href || ROUTES.contact}>{content.cta}</ButtonLink>
                </StaggerItem>
              )}
            </Stagger>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
