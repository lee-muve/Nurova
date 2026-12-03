'use client';

import { useEffect, useState } from 'react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { GradientHero } from '@/components/common/GradientHero';
import { pageText } from '@/components/about/aboutStyles';
import { ButtonLink, buttonClass } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { container, sectionHeading } from '@/components/home/homeStyles';
import { ROUTES } from '@/constants';
import type { CareersContent, Job } from '@/lib/content/contact';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/common/RichText';
import { toPlainText } from '@/lib/content/rich-text';

const VACANCIES_ID = 'vacancies';

/** "2026-11-12" as a Date at midnight UTC, or null. */
function parseDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  return match ? new Date(Date.UTC(+match[1], +match[2] - 1, +match[3])) : null;
}

/** "3 weeks ago", "1 day ago", "today". */
function relative(date: Date, now: Date) {
  const days = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 86_400_000));
  const rtf = new Intl.RelativeTimeFormat('en-GB', { numeric: 'auto' });
  if (days < 7) return rtf.format(-days, 'day');
  if (days < 30) return rtf.format(-Math.floor(days / 7), 'week');
  if (days < 365) return rtf.format(-Math.floor(days / 30), 'month');
  return rtf.format(-Math.floor(days / 365), 'year');
}

/**
 * When a job was listed. Pages are cached, so the server shows the date
 * ("12 November 2026") and the browser swaps in "3 weeks ago" after loading.
 */
function Listed({ value, label }: { value: string; label: string }) {
  const date = parseDate(value);
  const [ago, setAgo] = useState('');
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- uses the visitor's clock, after hydration
    if (date) setAgo(relative(date, new Date()));
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!date) return value ? <span>{`${label} ${value}`}</span> : null;
  const full = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  return (
    <span>
      {label}{' '}
      <time dateTime={value} title={full}>
        {ago || full}
      </time>
    </span>
  );
}

const applyHref = (job: Job) => job.applyHref || `${ROUTES.contact}?subject=${encodeURIComponent(`Application: ${job.title}`)}`;

/** One vacancy: title and details, when it was listed, its status, and View / Apply. */
function JobRow({ job, jobs }: { job: Job; jobs: CareersContent['jobs'] }) {
  const hasDescription = Boolean(toPlainText(job.description));
  return (
    <li className="flex flex-col gap-4 rounded-[2rem] bg-white px-6 py-5 text-brand-purple md:flex-row md:items-center xl:gap-0 xl:u-h-136 xl:u-rounded-68 xl:u-pl-53 xl:u-pr-71 xl:py-0">
      <div className="md:w-[36%] xl:u-w-468">
        <h3 className="text-xl font-bold leading-tight xl:u-text-32 xl:u-leading-38">{job.title}</h3>
        <p className="mt-1 text-sm xl:u-mt-4 xl:u-text-22">{job.details}</p>
      </div>
      <p className="text-sm font-semibold md:w-[20%] xl:u-w-273 xl:u-text-18">
        <Listed value={job.listed} label={jobs.listedLabel} />
      </p>
      <p className="text-sm font-semibold xl:u-text-18">
        {jobs.statusLabel}: {job.status}
      </p>
      <div className="flex gap-3 md:ml-auto xl:u-gap-15">
        {hasDescription && (
          <Dialog>
            <DialogTrigger className={buttonClass('coral', 'xl:u-min-w-95')}>
              {jobs.viewCta}
              <span className="sr-only"> {job.title}</span>
            </DialogTrigger>
            <DialogContent className="max-w-2xl rounded-[2rem] p-8 text-brand-purple">
              <DialogTitle className="text-2xl font-bold">{job.title}</DialogTitle>
              <DialogDescription className="text-base font-semibold text-brand-purple">
                {job.details} · {jobs.statusLabel}: {job.status}
              </DialogDescription>
              <RichText value={job.description} className="mt-2 max-h-[55vh] overflow-y-auto text-base leading-relaxed text-brand-ink" />
              <ButtonLink href={applyHref(job)} variant="violet" className="mt-4 w-fit justify-self-start">
                {jobs.applyCta}
              </ButtonLink>
            </DialogContent>
          </Dialog>
        )}
        <ButtonLink href={applyHref(job)} variant="violet" className="xl:u-min-w-100">
          {jobs.applyCta}
          <span className="sr-only"> for {job.title}</span>
        </ButtonLink>
      </div>
    </li>
  );
}

/** "Careers at Nurova": the lilac card with the vacancies in a scrolling list that fades out at the bottom. */
function Vacancies({ jobs }: { jobs: CareersContent['jobs'] }) {
  return (
    <section id={VACANCIES_ID} aria-labelledby="vacancies-heading" className="mx-auto mt-14 w-[calc(100%-2.5rem)] scroll-mt-24 sm:w-[calc(100%-4rem)] xl:u-mt-99 xl:u-w-1515">
      <Reveal from="up" className="rounded-[2rem] bg-[#deb0fa] px-5 py-10 sm:px-10 xl:u-rounded-50 xl:u-pl-80 xl:u-pr-85 xl:u-pt-65 xl:u-pb-53">
        <h2 id="vacancies-heading" className={cn(sectionHeading, 'text-center text-brand-purple')}>
          {jobs.title}
        </h2>
        {jobs.items.length ? (
          <div className="relative mt-8 xl:u-mt-63">
            <ul className="white-scrollbar space-y-4 lg:max-h-[34rem] lg:overflow-y-auto lg:pr-6 lg:pb-10 xl:max-h-none xl:u-h-543 xl:space-y-0 xl:u-pr-38 xl:[&>li+li]:u-mt-22">
              {jobs.items.map((job, i) => (
                <JobRow key={i} job={job} jobs={jobs} />
              ))}
            </ul>
            {/* The last row fades into the card, as in the design (the scrollbar stays clear of it). */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-12 bg-gradient-to-b from-[#deb0fa]/0 to-[#deb0fa] lg:block lg:right-10 xl:u-right-54 xl:u-h-40"
            />
          </div>
        ) : (
          <p className={cn(pageText, 'mt-8 text-center text-brand-purple')}>{jobs.emptyText}</p>
        )}
      </Reveal>
    </section>
  );
}

/** The Careers page; `content` is edited in the dashboard (Website content → Contact › Careers). */
export function CareersPage({ content }: { content: CareersContent }) {
  const { hero, why, jobs } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip pb-16 xl:u-pb-103">
      <GradientHero
        id="careers-heading"
        label={content.label}
        title={hero.title}
        body={hero.body}
        bodyWidth="xl:u-max-w-900"
        primary={{ label: hero.primaryCta, href: `#${VACANCIES_ID}` }}
        secondary={{ label: hero.secondaryCta, href: ROUTES.contact }}
        image={null}
        imageClassName=""
        bodyGap="xl:u-mt-32"
        height={506}
        paddingBottom={88}
        swirlClassName="xl:u-left-790 xl:-u-top-103 xl:u-w-980"
      />

      <section aria-labelledby="why-heading" className={cn(container, 'mt-14 text-center text-brand-purple sm:mt-16 xl:u-mt-101')}>
        <Stagger stagger={0.14}>
          <StaggerItem>
            <h2 id="why-heading" className={sectionHeading}>
              {why.title}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <RichText value={why.body} breaks="desktop" className={cn(pageText, 'mx-auto mt-5 max-w-3xl xl:u-mt-37 xl:max-w-none')} />
          </StaggerItem>
          <StaggerItem className="mt-8 flex flex-wrap justify-center gap-3 xl:u-mt-36 xl:u-gap-24">
            <ButtonLink href={`#${VACANCIES_ID}`} variant="purple">
              {why.primaryCta}
            </ButtonLink>
            <ButtonLink href={ROUTES.contact} variant="outlinePurple">
              {why.secondaryCta}
            </ButtonLink>
          </StaggerItem>
        </Stagger>
      </section>

      <Vacancies jobs={jobs} />
    </div>
  );
}
