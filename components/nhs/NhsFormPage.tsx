'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { BotTrap, useFormSubmit } from '@/components/forms/BotTrap';
import { PageLabel } from '@/components/about/PageLabel';
import { pageHeading, pageText } from '@/components/about/aboutStyles';
import { ButtonLink, buttonClass } from '@/components/ui/button';
import { container, gradient } from '@/components/home/homeStyles';
import { RichText } from '@/components/common/RichText';
import { NHS_DEFAULTS, nhsFieldKeys, type NhsFormContent } from '@/lib/content/nhs';
import { submitNhs } from '@/lib/forms/submit';
import { NHS_FIELDS, nhsFieldRequired, type NhsFieldKey, type NhsForm } from '@/lib/forms/shared';
import { cn } from '@/lib/utils';

const label = 'block pl-1 text-sm font-bold xl:pl-0 xl:u-text-20 xl:leading-none';
const pill =
  'mt-2 block h-12 w-full rounded-full bg-white px-5 text-base text-brand-ink placeholder:font-medium placeholder:text-[#bdbdbd] transition-shadow focus:outline-none focus-visible:shadow-[0_0_0_4px_rgba(247,86,88,0.6)] xl:u-mt-19 xl:u-h-50 xl:u-px-24 xl:u-text-18';

/** “Manage your NHS referral”: the NHS’s own service, so it opens in a new tab. */
function ManageLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass('outlineWhite', className)}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** One question: a dropdown for choices, a growing box for longer answers, otherwise a single line. */
function Question({ name, text, placeholder, required, onChoose }: { name: NhsFieldKey; text: string; placeholder: string; required: boolean; onChoose?: (value: string) => void }) {
  const def = NHS_FIELDS[name];
  const autoComplete = 'autoComplete' in def ? def.autoComplete : name === 'contact' ? 'email' : 'off';

  return (
    <label className="block">
      <span className={label}>{text}</span>
      {def.kind === 'choice' ? (
        <span className="relative block">
          <select
            name={name}
            required={required}
            defaultValue=""
            onChange={(e) => onChoose?.(e.target.value)}
            className={cn(pill, 'cursor-pointer appearance-none pr-12 invalid:font-medium invalid:text-[#bdbdbd] [&>option]:text-brand-ink xl:u-pr-56')}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {Object.entries(def.options).map(([value, optionText]) => (
              <option key={value} value={value}>
                {optionText}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-purple xl:u-right-24" />
        </span>
      ) : def.kind === 'long' ? (
        <textarea
          name={name}
          required={required}
          maxLength={def.max}
          rows={1}
          placeholder={placeholder}
          className={cn(pill, 'h-auto min-h-12 resize-y rounded-[1.5rem] py-3 [field-sizing:content] xl:u-min-h-50 xl:max-h-[calc(var(--u)*300)] xl:u-rounded-25 xl:u-py-11')}
        />
      ) : (
        <input name={name} required={required} maxLength={def.max} autoComplete={autoComplete} placeholder={placeholder} className={pill} />
      )}
    </label>
  );
}

/**
 * An NHS help form: the coral-to-purple card with the heading, text, the
 * questions this form asks and, once sent, the thank-you card in its place.
 * Enquiries arrive in the dashboard Inbox under the form’s own name.
 */
export function NhsFormPage({ form, content }: { form: NhsForm; content: NhsFormContent }) {
  const { pending, error, reference, submit } = useFormSubmit();
  const [forWhom, setForWhom] = useState('');
  const sentHeading = useRef<HTMLHeadingElement>(null);
  const keys = nhsFieldKeys(form);
  const defaults = NHS_DEFAULTS[form];
  const showManage = Boolean(content.manageCta && content.manageHref);

  // Bring the thank-you message into view and move focus to it, as the form it replaces is gone.
  useEffect(() => {
    if (reference === null) return;
    sentHeading.current?.focus({ preventScroll: true });
    sentHeading.current?.closest('section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [reference]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);
    const answers = Object.fromEntries(keys.map((key) => [key, String(data.get(key) ?? '')]));
    submit(el, (meta) => submitNhs(form, answers, meta));
  };

  const cardPadding = 'rounded-[2rem] px-6 pb-10 pt-12 text-white sm:px-12 xl:u-rounded-50 xl:u-pl-88 xl:u-pr-90 xl:u-pt-88 xl:u-pb-95';

  return (
    <div className="flex w-full flex-col overflow-x-clip pb-16 xl:u-pb-101">
      <section aria-labelledby="nhs-form-heading" className={cn(container, 'mt-4 scroll-mt-28 xl:u-mt-124')}>
        <PageLabel>{content.label}</PageLabel>

        {reference !== null ? (
          <div role="status" className={cn('relative mt-5 overflow-hidden xl:u-mt-39', cardPadding)}>
            {/* The site gradient turned around: violet at the top left, coral at the bottom right. */}
            <span aria-hidden="true" className={cn(gradient, 'absolute inset-0 rotate-180')} />
            <div className="relative">
              <h1 id="nhs-form-heading" ref={sentHeading} tabIndex={-1} className={cn(pageHeading, 'outline-none xl:u-pl-12')}>
                {content.sent.title}
              </h1>
              <p className={cn(pageText, 'mt-5 xl:u-mt-31 xl:u-max-w-1518 xl:u-pl-12 xl:min-h-[calc(var(--u)*90)]')}>{content.sent.body.replace('{reference}', reference)}</p>
              <div className="mt-8 flex flex-wrap gap-3 xl:u-mt-50 xl:u-gap-17 xl:u-pl-12">
                <ButtonLink href={content.sent.homeHref || '/'}>{content.sent.homeCta}</ButtonLink>
                {content.sent.showManage && showManage && <ManageLink href={content.manageHref}>{content.manageCta}</ManageLink>}
              </div>
            </div>
          </div>
        ) : (
          <Reveal onLoad from="zoom" delay={0.1} className="mt-5 xl:u-mt-39">
            <div className={cn(gradient, cardPadding)}>
              <h1 id="nhs-form-heading" className={cn(pageHeading, 'xl:u-pl-12')}>
                {content.title}
              </h1>
              <RichText value={content.body} breaks="none" className={cn(pageText, 'mt-5 xl:u-mt-31 xl:u-pl-12')} />
              {showManage && (
                <ManageLink href={content.manageHref} className="mt-5 xl:u-mt-20 xl:u-ml-12">
                  {content.manageCta}
                </ManageLink>
              )}

              <form onSubmit={onSubmit} className={cn('relative', showManage ? 'mt-10 xl:u-mt-75' : 'mt-8 xl:u-mt-61')}>
                <BotTrap />
                <div className="grid gap-y-5 sm:grid-cols-2 sm:gap-x-6 xl:u-gap-x-30 xl:u-gap-y-25 xl:u-px-34">
                  {keys.map((key) => {
                    const copy = content.fields[key] ?? defaults.fields[key]!;
                    const required = nhsFieldRequired(key, forWhom);
                    const conditional = NHS_FIELDS[key].needed === 'others' || NHS_FIELDS[key].needed === 'professional';
                    return (
                      <Question
                        key={key}
                        name={key}
                        text={copy.label}
                        placeholder={conditional && !required ? content.notNeededPlaceholder : copy.placeholder}
                        required={required}
                        onChoose={key === 'forWhom' ? setForWhom : undefined}
                      />
                    );
                  })}
                </div>

                {error && (
                  <p role="alert" className="mt-6 rounded-[1.5rem] bg-white px-5 py-2 font-semibold text-brand-coral xl:u-mt-30 xl:u-text-18">
                    {error}
                  </p>
                )}
                <button type="submit" disabled={pending} className={buttonClass('purple', 'mt-8 xl:u-mt-83 xl:u-ml-12')}>
                  {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {content.submit}
                </button>
              </form>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
