'use client';

import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { BotTrap, useFormSubmit } from '@/components/forms/BotTrap';
import { SOCIALS } from '@/components/common/SocialLinks';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { STROKE_COLOURS } from '@/components/assessments/AssessmentPage';
import { ButtonLink, buttonClass } from '@/components/ui/button';
import { ClosingCta } from '@/components/home/ClosingCta';
import { container } from '@/components/home/homeStyles';
import { ROUTES } from '@/constants';
import type { ContactContent } from '@/lib/content/contact';
import type { SettingsContent } from '@/lib/content/pages';
import { submitContact } from '@/lib/forms/submit';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/common/RichText';

export const CHAT_ID = 'chat-to-us';

/** The cards' headings ("Get in Touch", "Chat to Us"): 80px in the design. */
const cardHeading = 'text-[2.4rem] font-bold leading-[1.1] sm:text-6xl xl:u-text-80 xl:u-leading-90';

/** The white card with the lilac border: heading, text and two buttons. */
function Intro({ intro }: { intro: ContactContent['intro'] }) {
  return (
    <Reveal onLoad from="up" delay={0.1} className="flex">
      <section
        aria-labelledby="contact-heading"
        className="flex flex-1 flex-col rounded-[2rem] border-[10px] border-[#deb0fa] bg-white px-6 py-10 text-brand-purple sm:px-10 xl:u-rounded-50 xl:u-border-15 xl:u-pl-87 xl:u-pr-60 xl:u-pt-61 xl:u-pb-83"
      >
        <h1 id="contact-heading" className={pageHeading}>
          {intro.title}
        </h1>
        <RichText value={intro.body} breaks="none" className={cn(pageText, 'mt-5 xl:u-mt-22')} />
        <div className="mt-8 flex flex-wrap gap-3 xl:mt-auto xl:u-gap-24">
          <ButtonLink href={intro.primaryHref} variant="purple">
            {intro.primaryCta}
          </ButtonLink>
          <ButtonLink href={intro.secondaryHref} variant="outlinePurple">
            {intro.secondaryCta}
          </ButtonLink>
        </div>
      </section>
    </Reveal>
  );
}

/** The lilac card: phone, email, office and social links. */
function Details({ details, settings }: { details: ContactContent['details']; settings: SettingsContent }) {
  const { contact, address, socials } = settings;
  const group = 'text-base leading-snug sm:text-lg xl:u-text-30 xl:u-leading-36';
  return (
    <Reveal onLoad from="up" delay={0.2} className="flex">
      <section
        aria-labelledby="details-heading"
        className="flex-1 rounded-[2rem] bg-[#deb0fa] px-6 py-10 text-brand-purple sm:px-10 xl:u-rounded-50 xl:u-pl-62 xl:u-pr-40 xl:u-pt-45 xl:u-pb-42"
      >
        <h2 id="details-heading" className={cardHeading}>
          {details.title}
        </h2>
        <dl className={cn(group, 'mt-6 space-y-5 xl:u-mt-23 xl:space-y-0')}>
          <div>
            <dt className="font-bold">{details.phoneLabel}</dt>
            <dd>
              <a href={`tel:${contact.phoneInternational.replace(/\s+/g, '')}`} className="hover:underline">
                {contact.phone}
              </a>
            </dd>
          </div>
          <div className="xl:u-mt-36">
            <dt className="font-bold">{details.emailLabel}</dt>
            <dd>
              <a href={`mailto:${details.email}`} className="break-words hover:underline">
                {details.email}
              </a>
            </dd>
          </div>
          <div className="xl:u-mt-37">
            <dt className="font-bold">{details.officeLabel}</dt>
            <dd>
              <address className="not-italic">
                {address.lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </dd>
          </div>
        </dl>
        <div className="mt-6 flex gap-3 xl:u-mt-26 xl:u-gap-14">
          {SOCIALS.map((s) => {
            // The footer's icon shapes, filled purple for the lilac card.
            const icon = (
              <span
                aria-hidden="true"
                className="block size-9 bg-brand-purple [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] xl:u-size-37"
                style={{ maskImage: `url(${s.icon})` }}
              />
            );
            const motion = 'block rounded-full transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:-rotate-6';
            return socials[s.key] ? (
              <a
                key={s.key}
                href={socials[s.key]}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(motion, 'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2')}
              >
                {icon}
              </a>
            ) : (
              <span key={s.key} className={motion}>
                {icon}
              </span>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}

const field =
  'block w-full rounded-full bg-white px-5 text-base text-brand-ink transition-shadow focus:outline-none focus-visible:shadow-[0_0_0_4px_rgba(164,58,226,0.45)] xl:u-px-24 xl:u-text-20';
const fieldLabel = 'block text-sm font-bold xl:u-text-20';

/** "Chat to Us": every field is required. A `?subject=` in the address fills in the subject (e.g. from Careers → Apply). */
export function ChatForm({ form }: { form: ContactContent['form'] }) {
  const { pending, error, reference, submit } = useFormSubmit();
  const subjectRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const subject = new URLSearchParams(window.location.search).get('subject');
    if (subject && subjectRef.current && !subjectRef.current.value) {
      subjectRef.current.value = subject.slice(0, 200);
      sectionRef.current?.scrollIntoView({ block: 'start' });
    }
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);
    const value = (name: string) => String(data.get(name) ?? '');
    submit(el, (meta) => submitContact({ name: value('name'), email: value('email'), phone: value('phone'), subject: value('subject'), message: value('message') }, meta));
  };

  return (
    <section ref={sectionRef} id={CHAT_ID} aria-labelledby="chat-heading" className="scroll-mt-24">
      <Reveal from="up" className="rounded-[2rem] bg-[#deb0fa] px-6 py-10 text-brand-purple sm:px-10 xl:u-rounded-50 xl:u-pl-96 xl:u-pr-99 xl:u-pt-47 xl:u-pb-53">
        <h2 id="chat-heading" className={cardHeading}>
          {form.title}
        </h2>
        {reference !== null ? (
          <div role="status" className="mt-6 xl:u-mt-24">
            <p className="text-xl font-bold xl:u-text-35">{form.sentTitle}</p>
            <p className={cn(pageText, 'mt-3')}>{form.sentBody.replace('{reference}', reference)}</p>
          </div>
        ) : (
          <>
            <RichText value={form.body} breaks="none" className="mt-3 text-base xl:u-mt-5 xl:u-text-25 xl:u-leading-35" />
            <form onSubmit={onSubmit} noValidate={false} className="relative mt-6 xl:u-mt-19">
              <BotTrap />
              <div className="grid gap-x-[calc(var(--u)*62)] gap-y-5 sm:grid-cols-2 xl:gap-y-0">
                {(
                  [
                    ['name', form.nameLabel, 'text', 'name'],
                    ['email', form.emailLabel, 'email', 'email'],
                    ['phone', form.phoneLabel, 'tel', 'tel'],
                    ['subject', form.subjectLabel, 'text', 'off'],
                  ] as const
                ).map(([name, label, type, autoComplete], i) => (
                  <label key={name} className={cn('block', i > 1 && 'xl:u-mt-25')}>
                    <span className={fieldLabel}>
                      {label}
                      <span aria-hidden="true">*</span>
                    </span>
                    <input
                      ref={name === 'subject' ? subjectRef : undefined}
                      type={type}
                      name={name}
                      required
                      autoComplete={autoComplete}
                      maxLength={name === 'subject' ? 200 : 254}
                      className={cn(field, 'mt-2 h-11 xl:u-mt-9 xl:u-h-36')}
                    />
                  </label>
                ))}
              </div>
              <label className="mt-5 block xl:u-mt-25">
                <span className={fieldLabel}>
                  {form.messageLabel}
                  <span aria-hidden="true">*</span>
                </span>
                <textarea
                  name="message"
                  required
                  maxLength={6000}
                  rows={3}
                  className={cn(field, 'mt-2 resize-y rounded-[1.25rem] py-3 xl:u-mt-9 xl:u-h-106 xl:u-rounded-25 xl:u-py-12')}
                />
              </label>
              {error && (
                <p role="alert" className="mt-4 font-semibold text-brand-coral xl:u-text-20">
                  {error}
                </p>
              )}
              <button type="submit" disabled={pending} className={buttonClass('purple', 'mt-6 gap-2 xl:u-mt-35')}>
                {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {form.submit}
              </button>
            </form>
          </>
        )}
      </Reveal>
    </section>
  );
}

/** The Contact page; `content` is edited in the dashboard (Website content → Contact). */
export function ContactPage({ content, settings }: { content: ContactContent; settings: SettingsContent }) {
  const { closing } = content;
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <div className={cn(container, 'mt-4 xl:u-mt-124')}>
        <PageLabel>{content.label}</PageLabel>
        <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_minmax(0,40%)] xl:u-mt-38 xl:u-w-1619 xl:grid-cols-[calc(var(--u)*968)_1fr] xl:u-gap-25">
          <Intro intro={content.intro} />
          <Details details={content.details} settings={settings} />
        </div>
        <div className="mt-8 xl:u-mt-98 xl:u-w-1619">
          <ChatForm form={content.form} />
        </div>
      </div>
      <ClosingCta
        content={closing}
        variant="support"
        colors={[STROKE_COLOURS[closing.strokeLeft], STROKE_COLOURS[closing.strokeRight]]}
        primaryHref={ROUTES.professionals}
        paddingTop="xl:u-pt-95"
      />
    </div>
  );
}
