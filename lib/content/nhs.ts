/**
 * The three NHS help forms, under /nhs: local NHS referral pathways, NHS
 * appointment booking and NHS referral support. They share one layout and
 * one set of questions (lib/forms/shared.ts → NHS_FIELDS); each form picks
 * the questions it asks. Defaults are the copy from the designs.
 */
import { ROUTES } from '@/constants/navigation';
import type { NhsFieldKey } from '@/lib/forms/shared';

/** The NHS “Manage Your Referral” service, where patients view and book their referral appointments. */
export const NHS_MANAGE_REFERRAL_URL = 'https://www.ereferrals.nhs.uk/';

export interface NhsFormContent {
  label: string;
  title: string;
  body: string;
  /** The white outlined button under the text; hidden when either is empty. */
  manageCta: string;
  manageHref: string;
  /** A label and placeholder for each question the form asks. */
  fields: Partial<Record<NhsFieldKey, { label: string; placeholder: string }>>;
  /** Shown in place of the placeholder when a question doesn’t apply to who the form is for, e.g. “Your organisation and role” for someone filling it in for themselves. */
  notNeededPlaceholder: string;
  submit: string;
  /** Replaces the form once it’s sent. */
  sent: { title: string; body: string; homeCta: string; homeHref: string; showManage: boolean };
}

const REQUIRED = '*Required';
const OPTIONAL = 'Optional';

const field = (label: string, placeholder = REQUIRED) => ({ label, placeholder });

/** Questions most of the forms ask, in the same words. */
const common = {
  forWhom: field('Who are you completing this form for?'),
  helpWith: field('What do you need help with?'),
  name: field('Your full name'),
  contact: field('How can we safely contact you?', '*Email address or phone number'),
  relationship: field('Your relationship to the patient'),
  organisation: field('Your organisation and role'),
};

const MANAGE = { manageCta: 'Manage your NHS referral', manageHref: NHS_MANAGE_REFERRAL_URL };
const SENT = { title: 'Thank you for your enquiry!', homeCta: 'Back to Home', homeHref: ROUTES.home };

export const DEFAULT_NHS_PATHWAYS: NhsFormContent = {
  label: 'NHS referrals',
  title: 'Local NHS referral pathways',
  body: '<p>If your referral offers a bookable Nurova appointment, use the NHS App or NHS Manage Your Referral to view your options. Use this form if you need help accessing your booking or arranging an adjustment.</p>',
  ...MANAGE,
  fields: {
    forWhom: common.forWhom,
    helpWith: common.helpWith,
    area: field('Which local NHS area or SPA team is involved?'),
    name: common.name,
    contact: common.contact,
    relationship: common.relationship,
    organisation: common.organisation,
  },
  notNeededPlaceholder: OPTIONAL,
  submit: 'Send pathway enquiry',
  sent: { ...SENT, body: 'We’ve received your enquiry. We’ll help you identify the next step.', showManage: false },
};

export const DEFAULT_NHS_BOOKING: NhsFormContent = {
  label: 'NHS referrals',
  title: 'NHS appointment booking',
  body: '<p>If your referral offers a bookable Nurova appointment, use the NHS App or NHS Manage Your Referral to view your options. Use this form if you need help accessing your booking or arranging an adjustment.</p>',
  ...MANAGE,
  fields: {
    forWhom: common.forWhom,
    helpWith: common.helpWith,
    name: common.name,
    contact: common.contact,
    relationship: common.relationship,
    organisation: common.organisation,
    notes: field('Notes', OPTIONAL),
  },
  notNeededPlaceholder: OPTIONAL,
  submit: 'Send referral enquiry',
  sent: {
    ...SENT,
    body: 'We’ve received your request for booking help. Your appointment details will be confirmed through the NHS booking service or by our team after we verify your details.',
    showManage: true,
  },
};

export const DEFAULT_NHS_REFERRAL: NhsFormContent = {
  label: 'NHS referrals',
  title: 'NHS referral support',
  body: '<p>If your GP or referring clinician has sent your referral to Nurova through the NHS e-Referral Service, use this form to ask about its progress or get help with the next step. A clinician reviews the referral before an appointment can be arranged.</p>',
  manageCta: '',
  manageHref: '',
  fields: {
    forWhom: common.forWhom,
    referralSent: field('Has the referral already been sent to Nurova through NHS e-RS?'),
    helpWith: common.helpWith,
    name: common.name,
    contact: common.contact,
    relationship: field('Your relationship to the patient?'),
    organisation: common.organisation,
    communication: field('Do you need help communicating with us?', OPTIONAL),
  },
  notNeededPlaceholder: OPTIONAL,
  submit: 'Send referral enquiry',
  sent: {
    ...SENT,
    body: 'We’ve received your enquiry. We’ll use your chosen contact method to help with the next step. Your referral status and appointment will be confirmed separately.',
    showManage: false,
  },
};

/** Each NHS form's default copy; its `fields` also set which questions it asks, and in what order. */
export const NHS_DEFAULTS = {
  'nhs-pathways': DEFAULT_NHS_PATHWAYS,
  'nhs-booking': DEFAULT_NHS_BOOKING,
  'nhs-referral': DEFAULT_NHS_REFERRAL,
} as const;

/** The questions a form asks, in order. */
export const nhsFieldKeys = (form: keyof typeof NHS_DEFAULTS) => Object.keys(NHS_DEFAULTS[form].fields) as NhsFieldKey[];
