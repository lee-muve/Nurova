'use client';

import { Check, Loader2 } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { BotTrap, useFormSubmit } from '@/components/forms/BotTrap';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { buttonClass } from '@/components/ui/button';
import { container, gradient } from '@/components/home/homeStyles';
import type { FeedbackContent } from '@/lib/content/contact';
import { submitFeedback } from '@/lib/forms/submit';
import { FEEDBACK_ROLES, FEEDBACK_TYPES } from '@/lib/forms/shared';
import { cn } from '@/lib/utils';
import { RichText } from '@/components/common/RichText';

/** A translucent white panel on the gradient card, as in the design. */
const panel = 'rounded-[1.25rem] bg-white/20 p-5 transition-colors duration-300 focus-within:bg-white/25 xl:u-rounded-25';
const label = 'block text-sm font-bold xl:u-text-18';
const pill =
  'block h-12 w-full rounded-full bg-white px-5 text-base text-brand-ink placeholder:font-medium placeholder:text-[#bdbdbd] transition-shadow focus:outline-none focus-visible:shadow-[0_0_0_4px_rgba(247,86,88,0.6)] xl:u-h-50 xl:u-px-24 xl:u-text-18';

/** A label then a white pill that fills coral, with a tick, when chosen. */
function Choice({ name, value, children }: { name: string; value: string; children: React.ReactNode }) {
  return (
    <label className="group inline-flex cursor-pointer items-center gap-3 text-sm xl:u-gap-12 xl:u-text-18">
      <span>{children}</span>
      <input type="radio" name={name} value={value} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          'flex h-12 w-14 shrink-0 items-center justify-center rounded-full bg-white text-white transition duration-300 ease-out xl:u-h-50 xl:u-w-60',
          'group-hover:scale-105 group-active:scale-95 peer-checked:bg-brand-coral',
          '[&>svg]:scale-0 [&>svg]:transition-transform [&>svg]:duration-300 peer-checked:[&>svg]:scale-100',
          'peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-transparent'
        )}
      >
        <Check className="h-5 w-5" strokeWidth={3} />
      </span>
    </label>
  );
}

/**
 * Feedback, compliments and complaints: the gradient card with the heading,
 * text and form. Messages arrive in Inbox → Feedback. `content` is edited in
 * the dashboard (Website content → Contact › Feedback & complaints).
 */
export function FeedbackPage({ content }: { content: FeedbackContent }) {
  const { form } = content;
  const { pending, error, reference, submit } = useFormSubmit();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);
    const value = (name: string) => String(data.get(name) ?? '');
    submit(el, (meta) =>
      submitFeedback({ name: value('name'), email: value('email'), phone: value('phone'), role: value('role'), type: value('type'), message: value('message') }, meta)
    );
  };

  return (
    <div className="flex w-full flex-col overflow-x-clip pb-16 xl:u-pb-101">
      <section aria-labelledby="feedback-heading" className={cn(container, 'mt-4 xl:u-mt-124')}>
        <PageLabel>{content.label}</PageLabel>
        <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-39">
          <div className={cn(gradient, 'rounded-[2rem] px-6 pb-10 pt-12 text-white sm:px-12 xl:u-rounded-50 xl:u-pl-88 xl:u-pr-90 xl:u-pt-88 xl:u-pb-79')}>
            <h1 id="feedback-heading" className={cn(pageHeading, 'xl:u-pl-12')}>
              {content.title}
            </h1>
            <RichText value={content.body} breaks="none" className={cn(pageText, 'mt-5 xl:u-mt-31 xl:u-pl-12')} />

            {reference !== null ? (
              <div role="status" className={cn(panel, 'mt-8 xl:u-mt-40 xl:u-px-34 xl:u-py-34')}>
                <p className="text-xl font-bold xl:u-text-35">{form.sentTitle}</p>
                <p className={cn(pageText, 'mt-3')}>{form.sentBody.replace('{reference}', reference)}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative mt-8 xl:u-mt-38">
                <BotTrap />
                <div className={cn(panel, 'grid gap-x-[calc(var(--u)*31)] gap-y-4 sm:grid-cols-2 xl:gap-y-0 xl:u-px-34 xl:u-pt-30 xl:u-pb-23')}>
                  <label className="block">
                    <span className={label}>{form.nameLabel}</span>
                    <input name="name" required autoComplete="name" maxLength={120} placeholder={form.requiredPlaceholder} className={cn(pill, 'mt-2 xl:u-mt-15')} />
                  </label>
                  <label className="block">
                    <span className={label}>{form.emailLabel}</span>
                    <input name="email" type="email" required autoComplete="email" maxLength={254} placeholder={form.requiredPlaceholder} className={cn(pill, 'mt-2 xl:u-mt-15')} />
                  </label>
                  <label className="block xl:u-mt-23">
                    <span className={label}>{form.phoneLabel}</span>
                    <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder={form.optionalPlaceholder} className={cn(pill, 'mt-2 xl:u-mt-15')} />
                  </label>
                  <fieldset className="xl:u-mt-23">
                    <legend className={label}>{form.roleLabel}</legend>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3 xl:u-mt-15">
                      {Object.entries(FEEDBACK_ROLES).map(([value, text]) => (
                        <Choice key={value} name="role" value={value}>
                          {text}
                        </Choice>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:u-mt-19 xl:u-gap-20">
                  <fieldset className={cn(panel, 'xl:u-px-34 xl:u-pt-30 xl:u-pb-23')}>
                    <legend className="sr-only">{form.typeLabel}</legend>
                    <span aria-hidden="true" className={label}>
                      {form.typeLabel}
                    </span>
                    <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-3 xl:u-mt-21 xl:u-gap-x-42">
                      {Object.entries(FEEDBACK_TYPES).map(([value, text]) => (
                        <Choice key={value} name="type" value={value}>
                          {text}
                        </Choice>
                      ))}
                    </div>
                  </fieldset>
                  <label className={cn(panel, 'block xl:u-px-34 xl:u-pt-30 xl:u-pb-23')}>
                    <span className={label}>{form.messageLabel}</span>
                    <textarea
                      name="message"
                      required
                      maxLength={6000}
                      rows={1}
                      placeholder={form.messagePlaceholder}
                      className={cn(
                        pill,
                        'mt-2 h-auto min-h-12 resize-y rounded-[1.5rem] py-3 [field-sizing:content] xl:u-mt-16 xl:u-min-h-50 xl:max-h-[calc(var(--u)*300)] xl:u-rounded-25'
                      )}
                    />
                  </label>
                </div>

                {error && (
                  <p role="alert" className="mt-4 rounded-full bg-white px-5 py-2 font-semibold text-brand-coral xl:u-text-18">
                    {error}
                  </p>
                )}
                <button type="submit" disabled={pending} className={buttonClass('whitePurple', 'mt-6 gap-2 xl:u-mt-33')}>
                  {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {form.submit}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
