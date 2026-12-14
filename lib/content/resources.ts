/**
 * The Resources landing page (/resources). Defaults are the copy from the
 * design; each category button links to the page that covers it.
 */
import { ROUTES } from '@/constants';
import { slugify } from '@/lib/slug';
import type { StrokeTone } from './assessments';
import type { Photo } from './fields';

export interface ResourcesContent {
  /** The coral label above the hero. */
  label: string;
  hero: { title: string; body: string; image: Photo | null; primaryCta: string; secondaryCta: string; secondaryHref: string };
  /** The coral card with the category buttons. */
  categories: { title: string; body: string; items: { label: string; href: string }[] };
  closing: { title: string; body: string; primaryCta: string; primaryHref: string; secondaryCta: string; secondaryHref: string; strokeLeft: StrokeTone; strokeRight: StrokeTone };
}

/** A Policies & Procedures category, opened straight away. */
const policies = (category: string) => `${ROUTES.policies}?category=${slugify(category)}`;
/** An FAQs category, opened straight away. */
const faqs = (category: string) => `${ROUTES.faqs}?category=${slugify(category)}`;

export const DEFAULT_RESOURCES: ResourcesContent = {
  label: 'Resources',
  hero: {
    title: 'Knowledge creates\nconfidence.',
    body: 'Trusted resources for people exploring diagnosis,\nsupporting a child, adapting a workplace or learning\nabout neurodiversity.',
    image: { src: '/images/resources/hero.webp', alt: 'A smiling man in a mustard shirt with his arms folded', width: 721, height: 870 },
    primaryCta: 'Browse Resources',
    secondaryCta: 'Speak to Our Team',
    secondaryHref: ROUTES.contact,
  },
  categories: {
    title: 'Resource categories',
    body: 'Explore downloadable guides and featured articles on ADHD and autism for\nadults, parents, schools and employers.',
    items: [
      { label: 'For Parents & Carers', href: '/support/parent-support' },
      { label: 'For Adults', href: ROUTES.adultAssessments },
      { label: 'For Employers', href: ROUTES.professionalsEmployers },
      { label: 'For Schools', href: ROUTES.professionalsSchools },
      { label: 'Assessment Guides', href: ROUTES.assessments },
      { label: 'ADHD', href: ROUTES.conditionAdhd },
      { label: 'Support After Diagnosis', href: '/support/post-diagnostic-support' },
      { label: 'Professional Resources', href: ROUTES.professionals },
      { label: 'Autism', href: ROUTES.conditionAutism },
      { label: 'Policies', href: ROUTES.policies },
      { label: 'Forms', href: policies('Private bookings and payments') },
      { label: 'For Professionals', href: ROUTES.professionals },
      { label: 'Guidelines', href: policies('Support, safety and feedback') },
      { label: 'Treatment', href: faqs('Treatment') },
      { label: 'Data Protection', href: policies('Privacy and confidentiality') },
      { label: 'Children', href: ROUTES.childAssessments },
    ],
  },
  closing: {
    title: 'Understanding leads to\nbetter support.',
    body: 'Explore assessment and support options with Nurova Minds.\nChat to one of our clinicians or book an assessment.',
    primaryCta: 'Book an Assessment',
    primaryHref: ROUTES.book,
    secondaryCta: 'Contact Us',
    secondaryHref: ROUTES.contact,
    strokeLeft: 'violet',
    strokeRight: 'salmon',
  },
};
