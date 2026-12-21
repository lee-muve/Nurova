/**
 * Every page address the site links to, in one place. Most pages are still to
 * be built: the links are ready for them, and change here if an address does.
 */
export const ROUTES = {
  home: '/',
  about: '/about',
  team: '/about/team',
  ourApproach: '/about/our-approach',
  quality: '/about/quality-and-clinical-standards',
  assessments: '/assessments',
  adultAssessments: '/assessments/adults',
  childAssessments: '/assessments/children',
  adultAdhd: '/assessments/adults/adhd',
  adultAutism: '/assessments/adults/autism',
  childAdhd: '/assessments/children/adhd',
  childAutism: '/assessments/children/autism',
  combinedAssessment: '/assessments/adhd-and-autism',
  assessmentJourney: '/assessments#journey',
  conditions: '/conditions',
  conditionAdhd: '/conditions/adhd',
  conditionAutism: '/conditions/autism',
  conditionAudhd: '/conditions/audhd',
  conditionDyslexia: '/conditions/dyslexia',
  conditionDyspraxia: '/conditions/dyspraxia',
  conditionExecutiveFunction: '/conditions/executive-function',
  support: '/support',
  rightToChoose: '/right-to-choose',
  /** Where the Right to Choose "Check eligibility" buttons go until there's an initial screening form. */
  checkEligibility: '/contact',
  professionals: '/for-professionals',
  professionalsSchools: '/for-professionals/schools',
  professionalsEmployers: '/for-professionals/employers',
  professionalsLocalAuthorities: '/for-professionals/local-authorities',
  gpReferrals: '/for-professionals/gp-referrals',
  resources: '/resources',
  faqs: '/resources/faqs',
  stories: '/resources/stories',
  policies: '/resources/policies-and-procedures',
  contact: '/contact',
  book: '/book-an-assessment',
  /** “Referrer Portal” is the Book an Assessment page (/referrer-portal redirects there too, see next.config.ts). */
  referrerPortal: '/book-an-assessment',
  accessibility: '/resources/policies-and-procedures/accessibility-statement',
  /** The policy pages the footer links to (Resources › Policies & Procedures › …). */
  terms: '/resources/policies-and-procedures/private-assessment-terms-and-conditions',
  revokeConsents: '/revoke-consents',
  privacy: '/resources/policies-and-procedures/patient-privacy-notice',
  feedback: '/feedback-and-complaints',
  careers: '/careers',
  /** The NHS help forms. */
  nhsPathways: '/nhs/local-referral-pathways',
  nhsBooking: '/nhs/appointment-booking',
  nhsReferral: '/nhs/referral-support',
} as const;

export type PageId = 'home' | 'about' | 'assessments' | 'conditions' | 'support' | 'right-to-choose' | 'for-professionals' | 'resources' | 'contact' | 'book';

export interface NavItem {
  label: string;
  href: string;
  /** Bold, e.g. the section's own page at the top of its dropdown. */
  bold?: boolean;
  /** Pages under this one, shown indented and in italics. */
  children?: NavItem[];
}

export interface NavLinkConfig {
  id: PageId;
  label: string;
  href: string;
  /** The pages listed in this item's dropdown. */
  dropdown?: NavItem[];
}

/** The main menu, in order. Contact and "Book an Assessment" are buttons at the end. */
export const NAV_LINKS: NavLinkConfig[] = [
  { id: 'home', label: 'Home', href: ROUTES.home },
  {
    id: 'about',
    label: 'About',
    href: ROUTES.about,
    dropdown: [
      { label: 'About Nurova Minds', href: ROUTES.about },
      { label: 'Meet the Team', href: ROUTES.team },
      { label: 'Our Approach', href: ROUTES.ourApproach },
      { label: 'Quality & Clinical Standards', href: ROUTES.quality },
    ],
  },
  {
    id: 'assessments',
    label: 'Assessments',
    href: ROUTES.assessments,
    dropdown: [
      { label: 'Assessments', href: ROUTES.assessments, bold: true },
      {
        label: 'Adult Assessments',
        href: ROUTES.adultAssessments,
        children: [
          { label: 'Adult ADHD Assessments', href: ROUTES.adultAdhd },
          { label: 'Adult Autism Assessments', href: ROUTES.adultAutism },
        ],
      },
      {
        label: 'Child Assessments',
        href: ROUTES.childAssessments,
        children: [
          { label: 'Child ADHD Assessments', href: ROUTES.childAdhd },
          { label: 'Child Autism Assessments', href: ROUTES.childAutism },
        ],
      },
      { label: 'Combined ADHD & Autism', href: ROUTES.combinedAssessment },
    ],
  },
  {
    id: 'conditions',
    label: 'Conditions',
    href: ROUTES.conditions,
    dropdown: [
      { label: 'ADHD', href: ROUTES.conditionAdhd },
      { label: 'Autism', href: ROUTES.conditionAutism },
      { label: 'AuDHD', href: ROUTES.conditionAudhd },
      { label: 'Dyslexia', href: ROUTES.conditionDyslexia },
      { label: 'Dyspraxia', href: ROUTES.conditionDyspraxia },
      { label: 'Executive Function', href: ROUTES.conditionExecutiveFunction },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    href: ROUTES.support,
    dropdown: [
      { label: 'Post-Diagnostic Support', href: '/support/post-diagnostic-support' },
      { label: 'ADHD Coaching', href: '/support/adhd-coaching' },
      { label: 'Therapy', href: '/support/therapy' },
      { label: 'Medication Pathway', href: '/support/medication-pathway' },
      { label: 'Parent Support', href: '/support/parent-support' },
    ],
  },
  { id: 'right-to-choose', label: 'Right to Choose', href: ROUTES.rightToChoose },
  {
    id: 'for-professionals',
    label: 'For Professionals',
    href: ROUTES.professionals,
    dropdown: [
      { label: 'Schools', href: ROUTES.professionalsSchools },
      { label: 'Employers', href: ROUTES.professionalsEmployers },
      { label: 'Local Authorities', href: ROUTES.professionalsLocalAuthorities },
      { label: 'GP Referrals', href: ROUTES.gpReferrals },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    href: ROUTES.resources,
    dropdown: [
      { label: 'FAQs', href: ROUTES.faqs },
      { label: 'Policies & Procedures', href: ROUTES.policies },
      { label: 'Stories & Impact', href: ROUTES.stories },
      { label: 'Accessibility', href: ROUTES.accessibility },
    ],
  },
];

export const CONTACT_LINK: NavLinkConfig = {
  id: 'contact',
  label: 'Contact',
  href: ROUTES.contact,
  dropdown: [
    { label: 'Get in Touch', href: ROUTES.contact },
    { label: 'Careers', href: ROUTES.careers },
    { label: 'Feedback & Complaints', href: ROUTES.feedback },
    { label: 'Referrer Portal', href: ROUTES.referrerPortal },
  ],
};

/** A booking card on the Book an Assessment page, opened straight to its terms pop-up (see BookingDialog). */
export const bookingCard = (slug: string) => `${ROUTES.book}?book=${slug}`;

/** The "Book an Assessment" button and its dropdown. */
export const BOOK_LINK: NavLinkConfig = {
  id: 'book',
  label: 'Book an Assessment',
  href: ROUTES.book,
  // The button itself goes to the booking page; these open its cards (the same order as on the page).
  dropdown: [
    { label: 'Private initial screening call', href: bookingCard('private-initial-screening-call') },
    { label: 'NHS referral support', href: ROUTES.nhsReferral },
    { label: 'NHS appointment booking', href: ROUTES.nhsBooking },
    { label: 'NHS ADHD initial screening call', href: bookingCard('nhs-adhd-initial-screening-call') },
  ],
};

/** Footer "Quick Links", in three columns. */
export const FOOTER_LINKS: { label: string; href: string }[][] = [
  [
    { label: 'About', href: ROUTES.about },
    { label: 'Referrer Portal', href: ROUTES.referrerPortal },
    { label: 'Accessibility', href: ROUTES.accessibility },
  ],
  [
    { label: 'Terms + Conditions', href: ROUTES.terms },
    { label: 'Revoke consents', href: ROUTES.revokeConsents },
    { label: 'Privacy Policy', href: ROUTES.privacy },
  ],
  [
    { label: 'Feedback & Complaints', href: ROUTES.feedback },
    { label: 'Careers', href: ROUTES.careers },
    { label: 'Contact', href: ROUTES.contact },
  ],
];

/** Which menu item a page belongs to, from its address (including the pages in its dropdown, such as /careers under Contact). */
/** Null when the page isn't part of any menu section (e.g. “page not found” or a page made with the page builder). */
export function activePage(pathname: string): PageId | null {
  const path = pathname.replace(/\/+$/, '') || '/';
  const [segment] = path.replace(/^\//, '').split('/');
  // Book comes before Contact: Contact's “Referrer Portal” is the booking page too, which belongs to Book.
  const match = [...NAV_LINKS, BOOK_LINK, CONTACT_LINK].find(
    (link) => link.href === `/${segment}` || link.dropdown?.some((item) => [item, ...(item.children ?? [])].some((i) => i.href.split('#')[0] === path))
  );
  // The NHS forms (/nhs/...) belong to Book, including any not in its dropdown.
  if (!match && segment === 'nhs') return 'book';
  // /home is the pre-launch preview of the home page.
  return match?.id ?? (path === '/home' ? 'home' : null);
}
