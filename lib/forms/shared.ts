/** Shared by the website forms (browser), their server actions and the dashboard Inbox. */
import type { FormKind, SubmissionStatus } from '@/lib/db/schema';

/** Each form's inbox in the dashboard. `prefix` starts its reference numbers. */
export const INBOXES: Record<FormKind, { label: string; description: string; prefix: string; path: string }> = {
  enquiry: { label: 'Enquiries', description: 'Messages from the “Get in touch” form on the coming-soon page.', prefix: 'NV-E', path: '/coming-soon' },
  contact: { label: 'Contact', description: 'Messages from the “Chat to Us” form on the Contact page.', prefix: 'NV-C', path: '/contact' },
  feedback: { label: 'Feedback', description: 'Feedback, compliments and complaints.', prefix: 'NV-F', path: '/feedback-and-complaints' },
  'nhs-pathways': { label: 'NHS pathways', description: 'Help with local NHS referral pathways.', prefix: 'NV-P', path: '/nhs/local-referral-pathways' },
  'nhs-booking': { label: 'NHS booking help', description: 'Help booking an NHS appointment or arranging an adjustment.', prefix: 'NV-B', path: '/nhs/appointment-booking' },
  'nhs-referral': { label: 'NHS referral support', description: 'Questions about NHS e-Referral Service referrals.', prefix: 'NV-R', path: '/nhs/referral-support' },
};

export const FORM_KINDS = Object.keys(INBOXES) as FormKind[];

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  open: 'Open',
  resolved: 'Resolved',
  archived: 'Archived',
};

// ── Enquiry form choices ───────────────────────────────────────────────────

/** "I'm enquiring…": pick one. */
export const ENQUIRER_TYPES = {
  myself: 'For myself',
  'someone-i-support': 'For my child or someone I support',
  professional: 'As a professional or on behalf of an organisation',
} as const;

export type EnquirerType = keyof typeof ENQUIRER_TYPES;

/** "What can we help with?": pick any, plus an optional "Something else". */
export const HELP_TOPICS = {
  adhd: 'ADHD assessment',
  autism: 'Autism assessment',
  combined: 'Combined ADHD and autism assessment',
  'post-diagnosis': 'Support after diagnosis',
  professional: 'Professional referrals and partnerships',
} as const;

export type HelpTopic = keyof typeof HELP_TOPICS;

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  enquirer: EnquirerType | '';
  topics: HelpTopic[];
  somethingElse: string;
  message: string;
}

// ── Contact and feedback forms ─────────────────────────────────────────────

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/** “I am a”: pick one. */
export const FEEDBACK_ROLES = { client: 'Client', family: 'Family', professional: 'Professional', other: 'Other' } as const;
export type FeedbackRole = keyof typeof FEEDBACK_ROLES;

/** “I want to give my”: pick one. */
export const FEEDBACK_TYPES = { feedback: 'Feedback', compliments: 'Compliments', complaints: 'Complaints' } as const;
export type FeedbackType = keyof typeof FEEDBACK_TYPES;

export interface FeedbackInput {
  name: string;
  email: string;
  phone: string;
  role: FeedbackRole | '';
  type: FeedbackType | '';
  message: string;
}

// ── NHS forms ──────────────────────────────────────────────────────────────

/** “Who are you completing this form for?”: pick one. */
export const NHS_FOR_WHOM = {
  myself: 'Myself',
  'someone-i-support': 'Someone I care for or support',
  professional: 'A patient, as a professional',
} as const;
export type NhsForWhom = keyof typeof NHS_FOR_WHOM;

/** “Has the referral already been sent to Nurova through NHS e-RS?”: pick one. */
export const NHS_REFERRAL_SENT = { yes: 'Yes', no: 'No', 'not-sure': 'I’m not sure' } as const;

/**
 * Every question the NHS forms can ask. Each form (lib/content/nhs.ts) asks
 * some of them, in its own order. `needed` says when an answer is required:
 * always, never, or only when the form is filled in for someone else
 * (`others`) or by a professional (`professional`).
 */
export const NHS_FIELDS = {
  forWhom: { kind: 'choice', options: NHS_FOR_WHOM, needed: 'always', max: 40 },
  referralSent: { kind: 'choice', options: NHS_REFERRAL_SENT, needed: 'always', max: 40 },
  helpWith: { kind: 'text', needed: 'always', max: 300 },
  area: { kind: 'text', needed: 'always', max: 200 },
  name: { kind: 'text', needed: 'always', max: 120, autoComplete: 'name' },
  contact: { kind: 'text', needed: 'always', max: 254 },
  relationship: { kind: 'text', needed: 'others', max: 200 },
  organisation: { kind: 'text', needed: 'professional', max: 200, autoComplete: 'organization-title' },
  notes: { kind: 'long', needed: 'never', max: 4000 },
  communication: { kind: 'long', needed: 'never', max: 2000 },
} as const satisfies Record<string, { kind: 'choice' | 'text' | 'long'; needed: 'always' | 'never' | 'others' | 'professional'; max: number; options?: Record<string, string>; autoComplete?: string }>;

export type NhsFieldKey = keyof typeof NHS_FIELDS;

/** Whether a question must be answered, given who the form is for (empty until chosen). */
export function nhsFieldRequired(key: NhsFieldKey, forWhom: string) {
  const { needed } = NHS_FIELDS[key];
  if (needed === 'always' || needed === 'never') return needed === 'always';
  // Until “who for” is chosen, show it as required, as in the design.
  if (!forWhom) return true;
  return needed === 'others' ? forWhom !== 'myself' : forWhom === 'professional';
}

/** The NHS forms, so the server action can check which form is being sent. */
export const NHS_FORMS = ['nhs-pathways', 'nhs-booking', 'nhs-referral'] as const;
export type NhsForm = (typeof NHS_FORMS)[number];

// ── Newsletter ─────────────────────────────────────────────────────────────

/** Where someone joined the newsletter, as listed in Inbox → Newsletter. */
export const NEWSLETTER_SOURCES = {
  'coming-soon': 'Coming-soon page',
  'enquiry-confirmation': 'After sending an enquiry',
} as const;

export type NewsletterSource = keyof typeof NEWSLETTER_SOURCES;

export const isNewsletterSource = (value: unknown): value is NewsletterSource =>
  typeof value === 'string' && Object.hasOwn(NEWSLETTER_SOURCES, value);

export const newsletterSourceLabel = (source: string) => (isNewsletterSource(source) ? NEWSLETTER_SOURCES[source] : source);

/** What every form's server action returns. */
export type SubmitResult = { ok: true; reference: string } | { ok: false; error: string };

/** Anti-spam values sent with every form (see BotTrap). */
export interface BotMeta {
  /** When the form was first shown (ms). */
  startedAt: number;
  /** A hidden field people never fill in. */
  website: string;
}
