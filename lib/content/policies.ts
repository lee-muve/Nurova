/**
 * The Policies & Procedures page (/resources/policies-and-procedures) and each
 * policy's own page (/resources/policies-and-procedures/<slug>). A policy's
 * “View” button opens its own page when it has text, otherwise its uploaded
 * document, otherwise the page given instead.
 *
 * Defaults: the titles shown in the design with starter text. The text is a
 * template, not legal advice: the [bracketed] details and the wording must be
 * completed and checked by the client before launch.
 */
import { slugify } from '@/lib/slug';
import type { StrokeTone } from './assessments';

export interface Policy {
  /** The policy's address: /resources/policies-and-procedures/<slug>. */
  slug: string;
  title: string;
  /** The short text in the list. */
  summary: string;
  /** When the policy was last updated, YYYY-MM-DD; shown as e.g. “3 December 2026”. */
  updated: string;
  /** The policy itself. A line starting “## ” is a section heading; a blank line starts a new paragraph. */
  body: string;
  /** An uploaded PDF, used when there's no text; opens in a new tab. */
  document: string;
  /** A page to open instead, when there's neither text nor a document. */
  href: string;
  /** Category names this policy is listed under (must match names in `categories`). */
  categories: string[];
}

export interface PoliciesContent {
  /** The coral label at the top (also on each policy's page). */
  label: string;
  /** The filter buttons, in order; the page opens on the first. */
  categories: string[];
  /** The button under each policy. */
  viewLabel: string;
  /** Before the date on each policy's page. */
  updatedLabel: string;
  /** Shown when a category has no policies yet. */
  emptyText: string;
  items: Policy[];
  closing: { title: string; body: string; primaryCta: string; secondaryCta: string; strokeLeft: StrokeTone; strokeRight: StrokeTone };
}

/** A policy's address. */
export const policyPath = (slug: string) => `/resources/policies-and-procedures/${slugify(slug)}`;

const PRIVACY = 'Privacy and confidentiality';
const BOOKINGS = 'Private bookings and payments';
const SUPPORT = 'Support, safety and feedback';
const WEBSITE = 'Using our website';

const UPDATED = '2026-12-03';

const policy = (slug: string, categories: string[], title: string, summary: string, body: string): Policy => ({
  slug,
  title,
  summary,
  updated: UPDATED,
  body,
  document: '',
  href: '',
  categories,
});

const CONTACT_SECTION = '## Contact us\nIf you have any questions about this policy, please contact us at [contact email] or write to us at [postal address].';

export const DEFAULT_POLICIES: PoliciesContent = {
  label: 'Policies & Procedures',
  categories: [PRIVACY, BOOKINGS, SUPPORT, WEBSITE],
  viewLabel: 'View',
  updatedLabel: 'Last updated',
  emptyText: 'There are no policies in this category yet. Please get in touch if you need a copy of a policy.',
  items: [
    policy(
      'patient-privacy-notice',
      [PRIVACY],
      'Patient Privacy Notice',
      'Find out how we use and protect the information you share with us when you enquire, are referred or receive an ADHD or autism assessment.',
      `## Who we are
Nurova Minds provides ADHD and autism assessments and support. [Registered company name] is responsible for how we use your personal information. You can contact us at [privacy email] or [postal address].

## What information we collect
When you contact us, book an assessment, make a referral or share feedback, we may collect your name, contact details and the information you choose to provide. If you come to us for an assessment, we may also collect questionnaires, relevant health and developmental information, clinical notes and assessment outcomes.
Where relevant to your assessment, we may receive information from your parent or carer, GP, school or referring professional.

## How we use your information
We use your information to respond to enquiries, manage referrals and appointments, carry out assessments, prepare reports, process payments and improve our services.

## Who we share it with
We only share your information when it’s needed to provide your care, when you’ve agreed or when the law requires it. This may include your GP, the professional who referred you, or the NHS service funding your assessment. We use trusted suppliers, such as secure IT and payment providers, who may only use your information on our instructions.

## How long we keep it
We keep clinical records for as long as the law and professional guidance require: [retention periods]. We keep other information only for as long as we need it.

## Your rights
You can ask for a copy of your information, ask us to correct it, and in some cases ask us to delete it or limit how we use it. Where we rely on your consent, you can withdraw it at any time. You also have the right to complain to the Information Commissioner’s Office (ico.org.uk).

${CONTACT_SECTION}`
    ),
    policy(
      'website-privacy-notice',
      [PRIVACY, WEBSITE],
      'Website Privacy Notice',
      'How we collect and use information when you visit our website, contact us or sign up for updates.',
      `## About this notice
This notice explains how [Registered company name] uses information collected through the Nurova Minds website.

## Information we collect
When you use our contact or enquiry forms, we collect the details you enter, such as your name, email address, phone number and message. If you sign up for updates, we collect your email address.

## How we use it
We use this information to reply to you, provide the information you’ve asked for and, if you’ve signed up, send you updates. You can unsubscribe at any time.

## Cookies
Our use of cookies is explained in our Cookie Policy.

${CONTACT_SECTION}`
    ),
    policy(
      'cookie-policy',
      [PRIVACY, WEBSITE],
      'Cookie Policy',
      'The cookies our website uses, what they do and how you can manage your preferences.',
      `## What cookies are
Cookies are small files stored on your device when you visit a website. They help the website work and can tell us how it’s used.

## The cookies we use
[List the cookies the website uses, what each one does and how long it lasts.]

## Managing cookies
You can block or delete cookies in your browser settings. Some parts of the website may not work properly if you do.

${CONTACT_SECTION}`
    ),
    policy(
      'private-assessment-terms-and-conditions',
      [PRIVACY, BOOKINGS],
      'Private Assessment Terms and Conditions',
      'The terms that apply when you book and pay for a private assessment with Nurova Minds.',
      `## About these terms
These terms apply when you book a private assessment with [Registered company name].

## Booking your assessment
[How bookings are made and confirmed, and what information is needed.]

## Fees and payment
[The fees, what they include and when payment is due.]

## Cancellations
Our Cancellation, Rescheduling and Refund Policy explains what happens if you need to change or cancel your appointment.

${CONTACT_SECTION}`
    ),
    policy(
      'cancellation-rescheduling-and-refund-policy',
      [PRIVACY, BOOKINGS],
      'Cancellation, Rescheduling and Refund Policy',
      'What happens if you need to cancel or change your appointment, and when refunds apply.',
      `## Changing your appointment
If you need to reschedule, please let us know as soon as possible. [Notice period and any charges.]

## Cancelling
[How to cancel, the notice needed and any charges.]

## Refunds
[When refunds apply and how long they take.]

${CONTACT_SECTION}`
    ),
    policy(
      'withdrawing-your-consent',
      [PRIVACY],
      'Withdrawing Your Consent',
      'How to withdraw consent you’ve given us, for example to share information with your GP or school.',
      `## Your right to withdraw consent
Where we rely on your consent, for example to contact your child’s school or share your report with someone, you can withdraw it at any time.

## How to withdraw consent
Contact us at [privacy email] and tell us which consent you’d like to withdraw. We’ll confirm once it’s done.

## What happens next
Withdrawing consent doesn’t affect anything we did before you withdrew it.`
    ),
    policy(
      'fees-and-payment-policy',
      [BOOKINGS],
      'Fees and Payment Policy',
      'Our assessment fees, what they include and how payment works.',
      `## Our fees
[The fee for each assessment and what it includes.]

## Paying for your assessment
[Accepted payment methods and when payment is due.]

${CONTACT_SECTION}`
    ),
    policy(
      'safeguarding-policy',
      [SUPPORT],
      'Safeguarding Policy',
      'How we keep children, young people and adults safe, and what we do if we have a concern.',
      `## Our commitment
Everyone at Nurova Minds has a responsibility to keep children, young people and adults at risk safe from harm.

## If we have a concern
[How concerns are raised and who the safeguarding lead is.]

## If you have a concern
If you’re worried about someone’s safety, contact us at [safeguarding email]. If someone is in immediate danger, call 999.`
    ),
    policy(
      'feedback-and-complaints-policy',
      [SUPPORT],
      'Feedback and Complaints Policy',
      'How to share feedback or make a complaint, and how we respond.',
      `## We welcome your feedback
Your feedback helps us improve. You can share compliments, comments or concerns at any time.

## Making a complaint
Contact us at [complaints email] or write to [postal address]. [How complaints are acknowledged, investigated and responded to, and the timescales.]

## If you’re not satisfied
[Where to escalate a complaint, e.g. the Parliamentary and Health Service Ombudsman for NHS-funded care.]`
    ),
    policy(
      'accessibility-statement',
      [WEBSITE],
      'Accessibility Statement',
      'How we make our website accessible and how to tell us about any problems.',
      `## Our approach
We want everyone to be able to use our website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.

## Known issues
[Any parts of the website that aren’t fully accessible yet.]

## Tell us about a problem
If you find something difficult to use, contact us at [contact email] and we’ll do our best to help.`
    ),
    policy(
      'website-terms-of-use',
      [WEBSITE],
      'Website Terms of Use',
      'The terms that apply when you use the Nurova Minds website.',
      `## About these terms
These terms apply to your use of the Nurova Minds website, run by [Registered company name].

## Using our website
The information on this website is for general guidance and isn’t a substitute for a clinical assessment.

${CONTACT_SECTION}`
    ),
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
