/**
 * The For Professionals pages: the overview (/for-professionals) and four
 * audience pages that share one template. Defaults are the copy from the designs.
 */
import { ROUTES } from '@/constants';
import type { StrokeTone } from './assessments';
import type { Photo } from './fields';

const photo = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height });

// ── Colour choices (shown as options in the dashboard) ─────────────────────

/** The hero card: pale colours with purple text. */
export const PROFESSIONAL_HERO_TONES = { blush: 'Blush', pink: 'Pink', lilac: 'Lilac', salmon: 'Salmon' } as const;
export type ProfessionalHeroTone = keyof typeof PROFESSIONAL_HERO_TONES;

/** The card under the hero. */
export const PROFESSIONAL_CARD_TONES = { coral: 'Coral', purple: 'Deep purple', violet: 'Violet', lilac: 'Lilac' } as const;
export type ProfessionalCardTone = keyof typeof PROFESSIONAL_CARD_TONES;

interface Closing {
  title: string;
  body: string;
  primaryCta: string;
  secondaryCta: string;
  strokeLeft: StrokeTone;
  strokeRight: StrokeTone;
}

const closing = (strokeLeft: StrokeTone, strokeRight: StrokeTone): Closing => ({
  title: 'Talk to us about a referral or\npartnership',
  body: 'If you’re unsure which route applies or want to discuss what your\norganisation needs, get in touch and we’ll help you find the right next step.',
  primaryCta: 'Make a professional enquiry',
  secondaryCta: 'Get in Touch',
  strokeLeft,
  strokeRight,
});

// ── The four audience pages ────────────────────────────────────────────────

export interface ProfessionalPageContent {
  /** The coral label above the hero. */
  label: string;
  hero: {
    tone: ProfessionalHeroTone;
    title: string;
    body: string;
    /** Fills the right of the card. */
    image: Photo | null;
    primaryCta: string;
    secondaryCta: string;
  };
  /** Where the two buttons go, in the hero and the card under it. */
  links: { primary: string; secondary: string };
  /** The centred card under the hero. */
  card: { tone: ProfessionalCardTone; title: string; body: string };
  closing: Closing;
}

export const DEFAULT_PROFESSIONALS_LOCAL_AUTHORITIES: ProfessionalPageContent = {
  label: 'Local Authorities',
  hero: {
    tone: 'blush',
    title: 'Supporting\ncommunities through\nearly understanding.',
    body: 'Nurova Minds partners with local authorities to provide accessible neurodevelopmental assessment and support services for children, adults and families.',
    image: photo('/images/professionals/local-authorities/hero.webp', 'A smiling woman in a green blazer standing outside with two colleagues', 650, 762),
    primaryCta: 'Discuss Partnership Opportunities',
    secondaryCta: 'Speak to Our Team',
  },
  links: { primary: ROUTES.contact, secondary: ROUTES.contact },
  card: {
    tone: 'coral',
    title: 'Partnership services',
    body: 'We work with local authorities to offer ADHD, autism and combined assessments, post-diagnostic support,\nguidance for families, recommendations for schools and training for community teams. We help families\nand professionals understand the assessment findings and agree on practical next steps.',
  },
  closing: closing('coral', 'coral'),
};

export const DEFAULT_PROFESSIONALS_EMPLOYERS: ProfessionalPageContent = {
  label: 'Employers',
  hero: {
    tone: 'pink',
    title: 'Creating\nworkplaces where\neveryone can thrive.',
    body: 'Nurova Minds partners with employers to provide assessment, workplace recommendations and practical support that benefits employees and organisations.',
    image: photo('/images/professionals/employers/hero.webp', 'Smiling colleagues sitting together at work', 679, 762),
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Speak to Our Team',
  },
  links: { primary: ROUTES.contact, secondary: ROUTES.contact },
  card: {
    tone: 'purple',
    title: 'Employer services',
    body: 'We offer workplace assessments and ADHD and autism assessments to help employers understand how best to support\nneurodivergent staff. We recommend reasonable adjustments tailored to each employee and provide training and practical\nguidance for managers. We also help employers support staff wellbeing and plan a return to work after an absence.',
  },
  closing: closing('coral', 'coral'),
};

export const DEFAULT_PROFESSIONALS_SCHOOLS: ProfessionalPageContent = {
  label: 'Schools',
  hero: {
    tone: 'lilac',
    title: 'Helping schools\nsupport every\nlearner.',
    body: 'Nurova Minds works with schools to provide high-quality assessments, practical recommendations and support that helps educators meet neurodivergent learners’ needs.',
    image: photo('/images/professionals/schools/hero.webp', 'Three smiling students looking at a laptop together', 759, 762),
    primaryCta: 'Refer a Learner',
    secondaryCta: 'Speak to Our Team',
  },
  links: { primary: ROUTES.contact, secondary: ROUTES.contact },
  card: {
    tone: 'violet',
    title: 'How we support schools',
    body: 'We offer assessments for learners, including a combined pathway. We work with parents, carers and school staff to\nunderstand each learner’s strengths and support needs. Our assessment reports include practical recommendations for the\nclassroom, and we offer guidance to help education teams put these into practice and support neurodivergent learners.',
  },
  closing: closing('coral', 'coral'),
};

export const DEFAULT_PROFESSIONALS_GP_REFERRALS: ProfessionalPageContent = {
  label: 'GP Referrals',
  hero: {
    tone: 'salmon',
    title: 'A trusted partner in\nneurodevelopmental\nassessment.',
    body: 'Nurova Minds works alongside GPs to provide timely,\nevidence-based assessments and clear recommendations that support ongoing care.',
    image: photo('/images/professionals/gp-referrals/hero.webp', 'A smiling doctor wearing a stethoscope', 625, 762),
    primaryCta: 'Refer a Patient',
    secondaryCta: 'Speak to Our Clinical Team',
  },
  links: { primary: ROUTES.contact, secondary: ROUTES.contact },
  card: {
    tone: 'lilac',
    title: 'What referrers can expect',
    body: 'You can expect timely communication throughout the referral and assessment process. We carry out comprehensive,\nevidence-based ADHD and autism assessments and provide a detailed report that explains our findings and sets out\npractical recommendations. We work with you to clarify next steps and support your patient’s ongoing care.',
  },
  closing: closing('violet', 'coral'),
};

// ── Overview (/for-professionals) ──────────────────────────────────────────

export interface ProfessionalsOverviewContent {
  label: string;
  hero: { title: string; body: string; image: Photo | null; primaryCta: string; secondaryCta: string };
  /** "Our professional services": heading, text and a row of cards, three at a time. */
  services: { title: string; body: string; cta: string; items: { title: string; body: string; href: string; /** Empty uses `cta`. */ linkLabel?: string }[] };
  closing: Closing;
}

export const DEFAULT_PROFESSIONALS_OVERVIEW: ProfessionalsOverviewContent = {
  label: 'For Professionals',
  hero: {
    title: 'Assessment\npathways for NHS\ntrusts and ICBs',
    body: 'If you work for an NHS trust or integrated care board, talk\nto us about ADHD, autism and combined assessment\npathways for children and adults.',
    image: photo('/images/professionals/overview/hero-clinician.webp', 'A smiling woman with curly hair holding a clipboard', 773, 890),
    primaryCta: 'Explore Our Support',
    secondaryCta: 'Contact Us',
  },
  services: {
    title: 'Our professional services',
    body: 'Our assessment reports explain the findings and set out practical next steps. Depending on the service, these may\ninclude recommendations for ongoing care, support at school or adjustments at work.',
    cta: 'Learn More',
    items: [
      {
        title: 'GPs and primary\ncare',
        body: 'Find out how to refer a patient for an ADHD or autism assessment and what to expect from the assessment, report and recommendations for ongoing care.',
        href: ROUTES.gpReferrals,
      },
      {
        title: 'Schools and\neducation\nsettings',
        body: 'Explore assessment options for learners and how we work with families and education teams to identify practical ways to support learners at school.',
        href: ROUTES.professionalsSchools,
      },
      {
        title: 'Employers and\nHR teams',
        body: 'Explore workplace assessments, recommendations for reasonable adjustments and guidance for managers supporting neurodivergent employees.',
        href: ROUTES.professionalsEmployers,
      },
      {
        title: 'Local\nauthorities',
        body: 'Find out how we partner with local authorities to provide accessible assessment and support for children, adults and families.',
        href: ROUTES.professionalsLocalAuthorities,
      },
      {
        title: 'NHS trusts\nand ICBs',
        body: 'Talk to us about ADHD, autism and combined assessment pathways for children and adults in your area.',
        href: ROUTES.contact,
      },
    ],
  },
  closing: closing('pink', 'pink'),
};
