/**
 * The Contact pages: Contact (/contact), Careers (/careers) and Feedback
 * (/feedback-and-complaints). Defaults are the copy from the designs. The
 * phone number, office and social links come from Site settings.
 */
import { ROUTES } from '@/constants';
import type { StrokeTone } from './assessments';

// ── Contact ────────────────────────────────────────────────────────────────

export interface ContactContent {
  label: string;
  /** The white card on the left. */
  intro: { title: string; body: string; primaryCta: string; primaryHref: string; secondaryCta: string; secondaryHref: string };
  /** The lilac card on the right; phone, office and social links are from Site settings. */
  details: { title: string; phoneLabel: string; emailLabel: string; email: string; officeLabel: string };
  /** The “Chat to Us” form. */
  form: {
    title: string;
    body: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submit: string;
    sentTitle: string;
    sentBody: string;
  };
  closing: { title: string; body: string; primaryCta: string; secondaryCta: string; strokeLeft: StrokeTone; strokeRight: StrokeTone };
}

export const DEFAULT_CONTACT: ContactContent = {
  label: 'Contact',
  intro: {
    title: 'We’re here to help.',
    body: 'Book a self-pay assessment online, or contact us if you have questions about an assessment or need help with booking. If you work for an NHS trust or integrated care board, visit our professionals page.',
    primaryCta: 'For Professionals',
    primaryHref: '/for-professionals',
    secondaryCta: 'Referral Portal',
    secondaryHref: ROUTES.referrerPortal,
  },
  details: { title: 'Get in Touch', phoneLabel: 'Phone', emailLabel: 'Email', email: 'hello@nurova.co.uk', officeLabel: 'Head Office' },
  form: {
    title: 'Chat to Us',
    body: 'Questions about our services, capacity, careers or partnerships? We’d love to hear from you.',
    nameLabel: 'Name',
    emailLabel: 'Email Address',
    phoneLabel: 'Phone Number',
    subjectLabel: 'Subject',
    messageLabel: 'Your Message',
    submit: 'Submit Form',
    sentTitle: 'Thank you, we’ve received your message.',
    sentBody: 'A member of our team will be in touch soon. Your reference is {reference}.',
  },
  closing: {
    title: 'Ready to take the\nnext step?',
    body: 'If you’re unsure which route applies or want to discuss what your\norganisation needs, get in touch and we’ll help you find the right next step.',
    primaryCta: 'Make a professional enquiry',
    secondaryCta: 'Get in Touch',
    strokeLeft: 'violet',
    strokeRight: 'violet',
  },
};

// ── Careers ────────────────────────────────────────────────────────────────

export interface Job {
  title: string;
  /** e.g. “Full Time | Birmingham, UK”. */
  details: string;
  /** When it was listed, YYYY-MM-DD; shown as e.g. “Listed 3 weeks ago”. */
  listed: string;
  status: string;
  /** Shown when “View” is pressed. A blank line starts a new paragraph. */
  description: string;
  /** Where “Apply” goes; empty opens the contact form with the job as the subject. */
  applyHref: string;
}

export interface CareersContent {
  label: string;
  hero: { title: string; body: string; primaryCta: string; secondaryCta: string };
  /** “Why join Nurova Minds?”: centred heading, text and buttons. */
  why: { title: string; body: string; primaryCta: string; secondaryCta: string };
  jobs: { title: string; listedLabel: string; statusLabel: string; viewCta: string; applyCta: string; emptyText: string; items: Job[] };
}

const job = (title: string, listed: string, description: string): Job => ({
  title,
  details: 'Full Time | Birmingham, UK',
  listed,
  status: 'Open',
  description,
  applyHref: '',
});

export const DEFAULT_CAREERS: CareersContent = {
  label: 'Contact',
  hero: {
    title: 'Help people find clarity.',
    body: 'Nurova Minds is building a team of clinicians and professionals\ncommitted to exceptional neurodevelopmental care.',
    primaryCta: 'View Vacancies',
    secondaryCta: 'Speak to Our Team',
  },
  why: {
    title: 'Why join Nurova Minds?',
    body: 'Meaningful work, supportive culture, professional development, flexible\nopportunities and multidisciplinary collaboration.',
    primaryCta: 'View Vacancies',
    secondaryCta: 'Speak to Our Team',
  },
  jobs: {
    title: 'Careers at Nurova',
    listedLabel: 'Listed',
    statusLabel: 'Status',
    viewCta: 'View',
    applyCta: 'Apply',
    emptyText: 'There are no vacancies right now. You’re welcome to get in touch about future opportunities.',
    items: [
      job(
        'Occupational Therapist',
        '2026-11-12',
        'Join our multidisciplinary team carrying out neurodevelopmental assessments for children and adults, with a focus on sensory processing, motor skills and everyday functioning.\n\n[Responsibilities, requirements, salary and how to apply.]'
      ),
      job(
        'Mental Health Nurse',
        '2026-11-26',
        'Support people through their assessment journey and contribute to our ADHD medication pathway, working closely with our clinicians.\n\n[Responsibilities, requirements, salary and how to apply.]'
      ),
      job(
        'ADHD Assessor',
        '2026-12-02',
        'Carry out high-quality ADHD assessments for children and adults, write clear reports and share findings with compassion.\n\n[Responsibilities, requirements, salary and how to apply.]'
      ),
      job(
        'Graphic Designer',
        '2026-11-05',
        'Help shape how Nurova Minds looks and communicates, creating clear, accessible materials for families and professionals.\n\n[Responsibilities, requirements, salary and how to apply.]'
      ),
    ],
  },
};

// ── Feedback ───────────────────────────────────────────────────────────────

export interface FeedbackContent {
  label: string;
  title: string;
  body: string;
  form: {
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    roleLabel: string;
    typeLabel: string;
    messageLabel: string;
    requiredPlaceholder: string;
    optionalPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    sentTitle: string;
    sentBody: string;
  };
}

export const DEFAULT_FEEDBACK: FeedbackContent = {
  label: 'Feedback',
  title: 'We thrive on feedback!',
  body: 'We’d like to hear about your experience with Nurova Minds. Whether something helped you feel more comfortable, a part of the process was unclear or you have a suggestion for how we could do better, please tell us using the form below. Your feedback helps us make our services clearer, more accessible and more supportive.',
  form: {
    nameLabel: 'Full name',
    emailLabel: 'Email address',
    phoneLabel: 'Phone number',
    roleLabel: 'I am a',
    typeLabel: 'I want to give my',
    messageLabel: 'Your Message',
    requiredPlaceholder: 'Required*',
    optionalPlaceholder: 'Optional',
    messagePlaceholder: 'Start Typing',
    submit: 'Submit',
    sentTitle: 'Thank you for your feedback.',
    sentBody: 'We read every message. If you’ve asked us to get back to you, we’ll be in touch soon. Your reference is {reference}.',
  },
};
