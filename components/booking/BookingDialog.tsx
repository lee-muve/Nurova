'use client';

import { Suspense, useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Check, ExternalLink } from 'lucide-react';
import { RichText } from '@/components/common/RichText';
import { buttonClass } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { embedSource } from '@/lib/content/embed';
import type { BookingContent } from '@/lib/content/booking';
import { cn } from '@/lib/utils';

/**
 * The link at the bottom of a booking card. Pressing it opens the terms and
 * conditions in a pop-up; once the visitor ticks that they accept them,
 * “Continue to booking” opens the card's booking form (Semble's online
 * booking) in a new tab. The terms have to be accepted for every booking: the
 * tick is cleared each time the pop-up opens. Without a usable form address
 * the card is a plain link instead.
 *
 * `/book-an-assessment?book=<slug>` (used by the menu's dropdown) opens the
 * card with that `slug` straight away; closing it clears the address again,
 * so the same menu link works a second time.
 */
export function BookingDialog({
  title,
  source,
  terms,
  fallbackHref,
  slug,
  className,
  children,
}: {
  /** The card's title, shown in the pop-up. */
  title: string;
  /** The embed code or link from the dashboard. */
  source: string;
  terms: BookingContent['terms'];
  /** Where the link goes when there's no booking form. */
  fallbackHref: string;
  /** Opens this card when the address has `?book=` set to it, e.g. “initial-consultation”. */
  slug?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const src = embedSource(source);
  if (!src) {
    return (
      <Link href={fallbackHref} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {slug && (
        // Reading the address needs a Suspense boundary so the page can still be prerendered.
        <Suspense fallback={null}>
          <OpenFromAddress slug={slug} open={open} onOpen={() => setOpen(true)} />
        </Suspense>
      )}
      <DialogTrigger className={cn(className, 'cursor-pointer')}>{children}</DialogTrigger>
      <DialogContent
        className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl flex-col gap-0 overflow-hidden border-0 p-0 xl:u-max-w-900 xl:u-rounded-30 [&>button:last-child]:text-white [&>button:last-child]:hover:bg-white/15 [&>button:last-child]:hover:text-white"
        aria-describedby={undefined}
      >
        {/* Mounted only while open, so the tick starts cleared every time. */}
        <TermsStep title={title} src={src} terms={terms} />
      </DialogContent>
    </Dialog>
  );
}

/** Opens the pop-up when `?book=` names this card, and clears it from the address once closed. */
function OpenFromAddress({ slug, open, onOpen }: { slug: string; open: boolean; onOpen: () => void }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const requested = params.get('book') === slug;

  useEffect(() => {
    if (requested && !open) onOpen();
    // Only react to the address changing, not to the pop-up being closed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requested]);

  useEffect(() => {
    if (!open && requested) router.replace(pathname, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return null;
}

function TermsStep({ title, src, terms }: { title: string; src: string; terms: BookingContent['terms'] }) {
  const [accepted, setAccepted] = useState(false);
  const [opened, setOpened] = useState(false);
  const checkboxId = useId();
  const checkboxLabelId = useId();

  const continueToBooking = () => {
    if (!accepted) return;
    // Opened straight from the press, so browsers don't block the new tab.
    window.open(src, '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <>
      <div className="bg-brand-coral py-5 pl-6 pr-14 text-white sm:pl-8">
        <p className="text-sm font-semibold text-white/85">{title}</p>
        <DialogTitle className="mt-0.5 text-xl leading-tight font-bold text-white sm:text-2xl">{opened ? terms.openedTitle : terms.title}</DialogTitle>
      </div>

      {opened ? (
        <div className="px-6 py-7 text-brand-purple sm:px-8" aria-live="polite">
          <DialogDescription className="sr-only">The booking form has opened in a new tab.</DialogDescription>
          <RichText value={terms.openedBody} breaks="none" className="text-base leading-relaxed" />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={src} target="_blank" rel="noopener noreferrer" className={buttonClass('outlinePurple')}>
              {terms.reopenCta}
              <ExternalLink aria-hidden="true" className="ml-2 size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <DialogClose className={cn(buttonClass('purple'), 'cursor-pointer')}>{terms.closeCta}</DialogClose>
          </div>
        </div>
      ) : (
        <>
          <DialogDescription className="sr-only">Read and accept the terms and conditions to continue to booking.</DialogDescription>
          <div className="faq-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-6 text-brand-purple sm:px-8">
            <RichText value={terms.body} breaks="none" className="text-base leading-relaxed [&_a]:font-semibold [&_a]:underline [&_h2]:mt-5 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3" />
          </div>
          <div className="border-t border-neutral-100 px-6 py-5 sm:px-8">
            {/* Not a <label>: the wording is rich text with links, so pressing the words ticks the box unless a link was pressed. */}
            <div className="flex items-start gap-3 text-base font-semibold text-brand-purple">
              <span className="relative mt-0.5 inline-flex size-6 shrink-0">
                <input
                  id={checkboxId}
                  type="checkbox"
                  aria-labelledby={checkboxLabelId}
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="peer size-6 cursor-pointer appearance-none rounded-md border-2 border-brand-purple bg-white transition checked:border-brand-coral checked:bg-brand-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet focus-visible:ring-offset-2"
                />
                <Check aria-hidden="true" className="pointer-events-none absolute inset-0 m-auto size-4 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} />
              </span>
              <div
                className="cursor-pointer leading-snug [&_a]:text-brand-coral"
                onClick={(e) => {
                  if (!(e.target as HTMLElement).closest('a')) setAccepted((v) => !v);
                }}
              >
                <RichText id={checkboxLabelId} value={terms.checkboxLabel} breaks="none" />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={continueToBooking}
                disabled={!accepted}
                className={cn(buttonClass('coral'), 'cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none')}
              >
                {terms.continueCta}
                <ExternalLink aria-hidden="true" className="ml-2 size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </button>
              <DialogClose className={cn(buttonClass('outlinePurple'), 'cursor-pointer')}>{terms.cancelCta}</DialogClose>
            </div>
          </div>
        </>
      )}
    </>
  );
}
