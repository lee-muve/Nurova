'use client';

import Link from 'next/link';
import { RotateCw } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { LongArrow } from '@/components/common/LongArrow';
import { Swirl } from '@/components/home/Decorations';
import { container, gradient } from '@/components/home/homeStyles';
import { ButtonLink, buttonClass } from '@/components/ui/button';
import { ROUTES } from '@/constants';
import { cn } from '@/lib/utils';

/** Where most visitors are heading; shown under the card so nobody hits a dead end. */
const HELPFUL_LINKS = [
  { label: 'Assessments', href: ROUTES.assessments },
  { label: 'Conditions', href: ROUTES.conditions },
  { label: 'Support', href: ROUTES.support },
  { label: 'Right to Choose', href: ROUTES.rightToChoose },
  { label: 'FAQs', href: ROUTES.faqs },
  { label: 'Contact Us', href: ROUTES.contact },
];

/**
 * The website's error pages ("page not found" and "something went wrong"), in
 * the site's own style: the coral label, the gradient card with the swirl and
 * a large outlined code, then quick links to the main sections.
 */
export function ErrorPage({
  label,
  code,
  title,
  body,
  onRetry,
}: {
  label: string;
  /** The large outlined text on the card ("404", "Oops"). */
  code: string;
  title: string;
  body: string;
  /** Shows a “Try again” button (for errors that may be temporary). */
  onRetry?: () => void;
}) {
  return (
    <div className="flex w-full flex-col overflow-x-clip pb-16 xl:u-pb-101">
      <section aria-labelledby="error-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
        <PageLabel>{label}</PageLabel>
        <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-39">
          <div className="relative isolate overflow-hidden rounded-[2rem] text-white xl:u-min-h-640 xl:u-rounded-50">
            <div aria-hidden="true" className={cn('absolute inset-0 -z-20', gradient)} />
            <Swirl delay={0.9} className="-z-10 left-[30%] top-[-3%] w-[100%] sm:left-[42%] sm:w-[70%] xl:u-left-860 xl:u-top-0 xl:u-w-940" />

            {/* The large outlined code, sitting behind the text on small screens and on the right from `lg` up. */}
            <p
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute -bottom-6 -right-2 -z-10 hidden select-none sm:block font-bold leading-none text-transparent opacity-60 [-webkit-text-stroke:2px_rgba(255,255,255,0.55)] lg:bottom-auto lg:right-[6%] lg:top-1/2 lg:-translate-y-1/2 lg:opacity-100 xl:u-right-110 xl:[-webkit-text-stroke:calc(var(--u)*4)_rgba(255,255,255,0.6)]',
                // Longer words (“Oops”) are set smaller so they stay clear of the text.
                code.length > 3 ? 'text-[7rem] sm:text-[10rem] xl:text-[calc(var(--u)*250)]' : 'text-[9rem] sm:text-[13rem] xl:text-[calc(var(--u)*340)]'
              )}
            >
              {code}
            </p>

            <Stagger onLoad delay={0.35} stagger={0.15} className="relative px-7 pb-12 pt-12 sm:px-12 sm:pb-16 sm:pt-16 lg:max-w-[60%] xl:u-max-w-1020 xl:u-pl-100 xl:u-pr-0 xl:u-pt-98 xl:u-pb-98">
              <StaggerItem>
                <h1 id="error-heading" className={pageHeading}>
                  {title}
                </h1>
              </StaggerItem>
              <StaggerItem>
                <p className={cn(pageText, 'mt-5 max-w-xl xl:u-mt-26 xl:u-max-w-760')}>{body}</p>
              </StaggerItem>
              <StaggerItem className="mt-8 flex flex-wrap gap-3 xl:u-mt-55 xl:u-gap-24">
                {onRetry ? (
                  <button type="button" onClick={onRetry} className={buttonClass('whitePurple', 'gap-2')}>
                    <RotateCw className="h-4 w-4" aria-hidden="true" /> Try again
                  </button>
                ) : (
                  <ButtonLink href={ROUTES.home} variant="whitePurple">
                    Go to the home page
                  </ButtonLink>
                )}
                <ButtonLink href={onRetry ? ROUTES.home : ROUTES.contact} variant="outlineWhite">
                  {onRetry ? 'Go to the home page' : 'Contact Us'}
                </ButtonLink>
              </StaggerItem>
            </Stagger>
          </div>
        </Reveal>
      </section>

      <nav aria-labelledby="helpful-links" className={cn(container, 'mt-12 text-center text-brand-purple sm:mt-16 xl:u-mt-90')}>
        <Reveal from="up">
          <h2 id="helpful-links" className="text-2xl font-bold sm:text-3xl xl:u-text-45 xl:u-leading-55">
            You might be looking for
          </h2>
        </Reveal>
        <Stagger stagger={0.06} as="ul" className="mt-6 flex flex-wrap justify-center gap-3 xl:u-mt-36 xl:u-gap-20">
          {HELPFUL_LINKS.map((link) => (
            <StaggerItem key={link.href} as="li" from="pop">
              <Link
                href={link.href}
                className="group inline-flex items-center gap-3 rounded-full border-2 border-brand-purple px-5 py-2.5 text-sm font-bold transition hover:bg-brand-purple hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet focus-visible:ring-offset-2 xl:u-gap-14 xl:u-px-28 xl:u-py-14 xl:u-text-22"
              >
                {link.label}
                <LongArrow className="w-8 transition-transform duration-300 group-hover:translate-x-1 xl:u-w-40" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </nav>
    </div>
  );
}
