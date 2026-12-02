/**
 * The Policies & Procedures page (/resources/policies-and-procedures): policies
 * filed under categories, shown one category at a time. Each policy's “View”
 * button opens its uploaded document, or a page if one is given instead.
 * Defaults: the titles shown in the design, plus starter entries to review.
 */
import { ROUTES } from '@/constants';
import type { StrokeTone } from './assessments';

export interface Policy {
  title: string;
  summary: string;
  /** An uploaded PDF; opens in a new tab. */
  document: string;
  /** A page to open instead, when there's no document (e.g. /privacy-policy). */
  href: string;
  /** Category names this policy is listed under (must match names in `categories`). */
  categories: string[];
}

export interface PoliciesContent {
  /** The coral label at the top. */
  label: string;
  /** The filter buttons, in order; the page opens on the first. */
  categories: string[];
  /** The button under each policy. */
  viewLabel: string;
  /** Shown when a category has no policies yet. */
  emptyText: string;
  items: Policy[];
  closing: { title: string; body: string; primaryCta: string; secondaryCta: string; strokeLeft: StrokeTone; strokeRight: StrokeTone };
}

const PRIVACY = 'Privacy and confidentiality';
const BOOKINGS = 'Private bookings and payments';
const SUPPORT = 'Support, safety and feedback';
const WEBSITE = 'Using our website';

const policy = (categories: string[], title: string, summary: string, href = ''): Policy => ({ title, summary, document: '', href, categories });

export const DEFAULT_POLICIES: PoliciesContent = {
  label: 'Policies & Procedures',
  categories: [PRIVACY, BOOKINGS, SUPPORT, WEBSITE],
  viewLabel: 'View',
  emptyText: 'There are no policies in this category yet. Please get in touch if you need a copy of a policy.',
  items: [
    policy(
      [PRIVACY],
      'Patient Privacy Notice',
      'Find out how we use and protect the information you share with us when you enquire, are referred or receive an ADHD or autism assessment.',
      ROUTES.privacy
    ),
    policy([PRIVACY, WEBSITE], 'Website Privacy Notice', 'How we collect and use information when you visit our website, contact us or sign up for updates.', ROUTES.privacy),
    policy([PRIVACY, WEBSITE], 'Cookie Policy', 'The cookies our website uses, what they do and how you can manage your preferences.', ROUTES.privacy),
    policy([PRIVACY, BOOKINGS], 'Private Assessment Terms and Conditions', 'The terms that apply when you book and pay for a private assessment with Nurova Minds.', ROUTES.terms),
    policy([PRIVACY, BOOKINGS], 'Cancellation, Rescheduling and Refund Policy', 'What happens if you need to cancel or change your appointment, and when refunds apply.'),
    policy([PRIVACY], 'Withdrawing Your Consent', 'How to withdraw consent you’ve given us, for example to share information with your GP or school.', ROUTES.revokeConsents),
    policy([BOOKINGS], 'Fees and Payment Policy', 'Our assessment fees, what they include and how payment works.'),
    policy([SUPPORT], 'Safeguarding Policy', 'How we keep children, young people and adults safe, and what we do if we have a concern.'),
    policy([SUPPORT], 'Feedback and Complaints Policy', 'How to share feedback or make a complaint, and how we respond.', ROUTES.feedback),
    policy([WEBSITE], 'Accessibility Statement', 'How we make our website accessible and how to tell us about any problems.', ROUTES.accessibility),
    policy([WEBSITE], 'Website Terms of Use', 'The terms that apply when you use the Nurova Minds website.', ROUTES.terms),
  ],
  closing: {
    title: 'Helping individuals build\nconfidence every day.',
    body: 'Explore assessment and support options with Nurova Minds.\nChat to one of our clinicians or book an assessment.',
    primaryCta: 'Book an Assessment',
    secondaryCta: 'Contact Us',
    strokeLeft: 'lavender',
    strokeRight: 'pink',
  },
};
