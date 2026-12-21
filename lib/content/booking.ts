/**
 * The Book an Assessment page (/book-an-assessment). Each booking card opens
 * its own Semble booking form in a pop-up; the dashboard holds each form's
 * address. Defaults are the copy from the design.
 */
import { ROUTES } from '@/constants';
import type { StrokeTone } from './assessments';
import { TERMS_AGREEMENT, TERMS_AT_A_GLANCE } from './policy-texts';

/** The Semble embed code the site was given; replace it per card in the dashboard. */
const SEMBLE_FORM =
  '<iframe src="https://online-booking.semble.io/?token=91b6667cd1f079311992b2a183aa5d3a912299a6" width="100%" height="800" frameborder="0" scrolling="auto" allow="payment *"></iframe>';

export interface BookingOption {
  title: string;
  body: string;
  /** The link at the bottom of the card, e.g. “Book an initial consultation”. */
  cta: string;
  /** The booking form, opened in a new tab after the terms pop-up: Semble’s embed code, or just its link (see lib/content/embed.ts). */
  bookingUrl: string;
  /** Where the card goes when it has no booking form, e.g. one of the NHS help forms. */
  href: string;
}

export interface BookingContent {
  /** The coral label above the hero. */
  label: string;
  hero: { title: string; body: string };
  /** The coral cards over the bottom of the hero. */
  options: BookingOption[];
  /**
   * The pop-up shown when a booking card is pressed: the terms and conditions,
   * which have to be accepted before the booking form opens in a new tab.
   */
  terms: {
    title: string;
    body: string;
    checkboxLabel: string;
    continueCta: string;
    cancelCta: string;
    /** Shown once the booking form has opened. */
    openedTitle: string;
    openedBody: string;
    reopenCta: string;
    closeCta: string;
  };
  help: { title: string; body: string; primaryCta: string; primaryHref: string; secondaryCta: string; secondaryHref: string };
  /** The violet cards. */
  /** `soonLabel` replaces the link on cards whose link is empty. */
  assessments: { cta: string; soonLabel: string; items: { title: string; body: string; href: string; /** Empty uses `cta`. */ linkLabel?: string }[] };
  tagline: string;
  closing: { title: string; body: string; primaryCta: string; primaryHref: string; secondaryCta: string; secondaryHref: string; strokeLeft: StrokeTone; strokeRight: StrokeTone };
}

export const DEFAULT_BOOKING: BookingContent = {
  label: 'Book an Assessment',
  hero: {
    title: 'Book an assessment or a call',
    body: 'Whether you’re ready to book your first appointment or want to talk through your options,\nwe’ll help you take the next step.',
  },
  options: [
    {
      title: 'Private initial\nscreening call',
      body: 'Considering a private ADHD or autism assessment? Book a call to discuss which pathway may be right for you and ask any questions before getting started.',
      cta: 'Book a private initial screening call',
      bookingUrl: SEMBLE_FORM,
      href: '',
    },
    {
      title: 'NHS referral\nsupport',
      body: 'Already referred to Nurova Minds by your GP or healthcare professional? Get help checking the progress of your referral, understanding the next steps or responding to a request from our team.',
      cta: 'Get help with your NHS referral',
      bookingUrl: '',
      href: ROUTES.nhsReferral,
    },
    {
      title: 'NHS\nappointment\nbooking',
      body: 'Need help booking or managing your NHS appointment? Our team can help you understand your booking options, access an existing appointment or request accessibility adjustments.',
      cta: 'Get NHS booking support',
      bookingUrl: '',
      href: ROUTES.nhsBooking,
    },
    {
      title: 'NHS ADHD initial\nscreening call',
      body: 'Book this call if you’ve been referred for an NHS ADHD assessment through your GP by secure email (Route 1) or through your Integrated Care Board’s Single Point of Access (Route 3).',
      cta: 'Book an NHS ADHD initial screening call',
      bookingUrl: SEMBLE_FORM,
      href: '',
    },
    {
      title: 'Initial\nconsultation',
      body: 'Ready to get started? Book your first appointment with Nurova Minds. We’ll talk through what brought you to us and explain the next steps in the assessment process.',
      cta: 'Book an initial consultation',
      bookingUrl: SEMBLE_FORM,
      href: '',
    },
  ],
  terms: {
    title: 'Terms and conditions',
    // A summary of the full terms (lib/content/policy-texts.ts); edited in the dashboard.
    body: `<p>Please read our terms before you book. Here they are at a glance:</p>${TERMS_AT_A_GLANCE}<p>Please also read our full <a href="${ROUTES.terms}" target="_blank" rel="noopener noreferrer">Terms and Conditions</a> (opens in a new tab). If anything is unclear, please <a href="${ROUTES.contact}" target="_blank" rel="noopener noreferrer">ask us</a> before you book.</p><h3>By continuing, you confirm that:</h3>${TERMS_AGREEMENT}`,
    checkboxLabel: `<p>I have read and agree to the <a href="${ROUTES.terms}" target="_blank" rel="noopener noreferrer">Terms and Conditions</a> and the <a href="${ROUTES.privacy}" target="_blank" rel="noopener noreferrer">Patient Privacy Notice</a>. I ask Nurova Minds to start my service within the 14-day cancellation period. I understand that if I cancel within 14 days, I will pay for any appointments that have already taken place (£100 for the initial screening call and £350 for each assessment appointment), and that I lose my right to cancel once my assessment is complete.</p>`,
    continueCta: 'Continue to booking',
    cancelCta: 'Cancel',
    openedTitle: 'Your booking has opened in a new tab',
    openedBody: '<p>Finish your booking in the new tab. If it didn’t open, use the button below.</p>',
    reopenCta: 'Open the booking page',
    closeCta: 'Close',
  },
  help: {
    title: 'Need help choosing?',
    body: 'If you’re unsure which option applies to you or need an adjustment to make\nbooking easier, get in touch and we’ll help.',
    primaryCta: 'Explore Assessments',
    primaryHref: ROUTES.assessments,
    secondaryCta: 'Speak to Our Team',
    secondaryHref: ROUTES.contact,
  },
  assessments: {
    cta: 'Learn More',
    soonLabel: 'Service Coming Soon',
    items: [
      {
        title: 'Adult ADHD\nAssessments',
        body: 'Explore whether ADHD could help explain longstanding patterns with attention, organisation or impulsivity.',
        href: ROUTES.adultAdhd,
      },
      {
        title: 'Adult Autism\nAssessments',
        body: 'Explore your experiences of communication, social situations, routines and sensory differences.',
        href: ROUTES.adultAutism,
      },
      {
        title: 'Hybrid ADHD\nand Autism\nAssessment',
        body: 'Explore ADHD and autism together in one assessment, with an integrated report and practical recommendations. Available for adults and children.',
        href: '',
      },
    ],
  },
  tagline: 'Adult ADHD, Adult Autism, Combined ADHD & Autism, cognitive assessment and support after diagnosis.',
  closing: {
    title: 'You don’t have to\nfigure it all out alone.',
    body: 'Wherever you are in your journey, our team is here to listen, understand your\nneeds and help you explore the support options available to you.',
    primaryCta: 'Explore Conditions',
    primaryHref: ROUTES.conditions,
    secondaryCta: 'Get in Touch',
    secondaryHref: ROUTES.contact,
    strokeLeft: 'pink',
    strokeRight: 'pink',
  },
};
