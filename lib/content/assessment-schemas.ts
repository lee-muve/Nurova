/** Editor schemas for the assessment pages (lib/content/assessments.ts). */
import { CALLOUT_TONES, FAQ_TONES, STEP_TONES, STROKE_TONES } from './assessments';
import { CONDITION_CARD_TONES, CONDITION_HERO_TONES } from './conditions';
import { PROFESSIONAL_CARD_TONES, PROFESSIONAL_HERO_TONES } from './professionals';
import { bool, embed, file, list, object, optional, photo, richtext, select, text, textarea, type Field } from './fields';
import type { NhsFormContent } from './nhs';

const heading = (label = 'Heading') => textarea(label, { rows: 2, help: 'A line break starts a new line on larger screens.' });
const body = (label = 'Text') => richtext(label);
const lines = (label = 'Text') => richtext(label, { help: 'Press Shift + Enter for a new line; it applies on larger screens.' });
const twoButtons = (first: string, second: string) => ({ primaryCta: text(`${first} button label`), secondaryCta: text(`${second} button label`) });

const cardSchema = object({ title: heading('Title'), body: body(), href: text('Link', { placeholder: '/assessments/adults/adhd' }), linkLabel: text('Link text', { placeholder: 'Learn More', help: 'The words on this card’s link. Leave empty for “Learn More”.' }) });

/** “Service Coming Soon”, at the top of each service page’s editor. */
const comingSoonSchema: Field = object(
  {
    enabled: bool('Show “Service Coming Soon” instead of this page', 'While this is ticked, visitors see only the card below, not the rest of the page. Untick it when the service is available.'),
    label: text('Label', { help: 'The coral label above the card, usually the service’s name.' }),
    title: text('Heading'),
    body: body(),
    cta: text('Button label', { help: 'Leave empty to hide the button.' }),
    href: text('Button link', { placeholder: '/contact' }),
  },
  'Service Coming Soon',
  'Switch this on while the service isn’t available yet. The page’s other sections stay saved for when you switch it off.'
);

export const assessmentPageSchema: Field = object({
  comingSoon: comingSoonSchema,
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      style: select('Style', { cutout: 'Cut-out photo on a white background', photo: 'Tinted photo filling the card' }),
      title: heading(),
      body: richtext('Text'),
      image: optional('Photo', photo('Photo', 'For the cut-out style, use a PNG or WebP with a transparent background.')),
      ...twoButtons('Main', '“Speak to a Specialist”'),
    },
    'Hero'
  ),
  callout: object(
    { tone: select('Colour', CALLOUT_TONES), title: heading(), body: body(), ...twoButtons('Main', '“For Professionals”') },
    'Card under the hero'
  ),
  process: object(
    {
      title: text('Heading'),
      steps: list('Steps', object({ title: text('Step'), tone: select('Colour', STEP_TONES) }), { itemTitle: 'title', min: 1, help: 'Shown three to a row.' }),
    },
    'Our assessment process'
  ),
  why: object({ title: heading(), body: body(), image: optional('Photo', photo('Photo'), 'Shown on the right.'), cta: text('Button label') }, 'Why choose Nurova Minds'),
  included: object({ title: text('Heading'), body: body(), ...twoButtons('“Speak to a Specialist”', '“Contact Us”') }, 'What’s included'),
  faq: object(
    {
      tone: select('Colour', FAQ_TONES),
      title: text('Heading'),
      items: list('Questions', object({ question: text('Question'), answer: body('Answer') }), { itemTitle: 'question', help: 'The first question starts open.' }),
      cta: text('“View All FAQ’s” button label'),
    },
    'Frequently asked questions'
  ),
  closing: object(
    {
      title: heading(),
      body: body(),
      ...twoButtons('Main', 'Second'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

export const assessmentHubSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      tone: select('Panel', { light: 'Frosted white, purple text', purple: 'Frosted purple, white text' }),
      title: heading(),
      body: body(),
      image: optional('Photo', photo('Photo'), 'Fills the card behind the panel.'),
      ...twoButtons('Main', '“Speak to a Specialist”'),
    },
    'Hero'
  ),
  cards: object({ tone: select('Colour', { pink: 'Pink, purple text', coral: 'Coral, white text' }), items: list('Cards', cardSchema, { itemTitle: 'title', min: 1 }) }, 'Assessment cards'),
  tagline: textarea('Line under the cards', { rows: 2 }),
  closing: object({ title: heading(), body: lines(), ...twoButtons('Main', '“Contact Us”') }, 'Closing call to action'),
});

export const assessmentsOverviewSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      title: heading(),
      body: body(),
      image: optional('Photo', photo('Photo', 'Use a PNG or WebP with a transparent background.'), 'A cut-out photo on the right; its head can rise above the card.'),
      ...twoButtons('“Explore Assessments”', '“Speak to a Specialist”'),
    },
    'Hero'
  ),
  finder: object({ title: text('Heading'), body: lines(), adultCta: text('“Adult Assessments” button label'), childCta: text('“Child Assessments” button label') }, 'Find the right assessment'),
  cards: list('Assessment cards', cardSchema, { itemTitle: 'title', min: 1, help: 'The carousel under “Find the right assessment”.' }),
  during: object(
    { title: text('Heading'), steps: list('Cards', object({ title: heading('Title'), body: body() }), { itemTitle: 'title', min: 1 }) },
    'What happens during an assessment'
  ),
  unsure: object({ title: text('Heading'), body: lines(), ...twoButtons('“Speak to a Specialist”', '“Contact Us”') }, 'Unsure which assessment to choose'),
  professionals: object({ title: text('Heading'), body: body(), cta: text('Button label') }, 'For schools, NHS teams and commissioners'),
});

// ── Conditions ─────────────────────────────────────────────────────────────

const points = (label: string) => list(label, textarea('Point', { rows: 2, help: 'A line break starts a new line.' }), { help: 'Shown as bullet points.' });

export const conditionPageSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      tone: select('Card colour', CONDITION_HERO_TONES),
      title: heading(),
      body: body(),
      image: optional('Photo', photo('Photo'), 'Fills the right of the card.'),
      ...twoButtons('Main', '“Speak to a Specialist”'),
    },
    'Hero'
  ),
  details: object(
    { tone: select('Card colour', CONDITION_CARD_TONES), title: text('Heading'), body: body(), left: points('Left column'), right: points('Right column') },
    'Characteristics card'
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('Main', '“Contact Us”'),
      squiggle: select('Left squiggle', { flipped: 'Upside down', upright: 'Upright' }),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── Right to Choose ────────────────────────────────────────────────────────

export const rightToChooseSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      title: heading(),
      body: body(),
      image: optional('Photo', photo('Photo', 'Use a PNG or WebP with a transparent background.'), 'A cut-out standing on the right of the card.'),
      ...twoButtons('“Check Your Eligibility”', '“Speak to Our Team”'),
    },
    'Hero'
  ),
  intro: object({ title: text('Heading'), body: lines(), ...twoButtons('“Check Your Eligibility”', '“Speak to Our Team”') }, 'What is Right to Choose?'),
  who: object({ title: heading(), body: body(), cta: text('“Speak to a Specialist” button label') }, 'Who can use it (white card)'),
  process: object(
    { title: text('Heading'), steps: list('Steps', text('Step'), { min: 1, help: 'Shown as a numbered list.' }), cta: text('“Check Eligibility” button label') },
    'How the process works (violet card)'
  ),
  checks: object(
    { title: text('Heading'), steps: list('Cards', object({ title: heading('Title'), body: body() }), { itemTitle: 'title', min: 1, help: 'Shown three across on larger screens.' }) },
    'What happens when we check eligibility'
  ),
  faq: object(
    {
      tone: select('Colour', FAQ_TONES),
      title: text('Heading'),
      items: list('Questions', object({ question: text('Question'), answer: body('Answer') }), { itemTitle: 'question', help: 'The first question starts open.' }),
      cta: text('“View All FAQ’s” button label'),
    },
    'Frequently asked questions'
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('“Check Eligibility”', '“Speak to a Specialist”'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── FAQs ───────────────────────────────────────────────────────────────────

export const faqPageSchema: Field = object({
  label: text('Label', { help: 'The coral label above the heading.' }),
  title: text('Heading'),
  categories: list('Categories', text('Category'), { min: 1, help: 'The filter buttons, in order.' }),
  allLabel: text('“All” button label', { help: 'The last button, which shows every question.' }),
  emptyText: textarea('Text for a category with no questions', { rows: 2 }),
  items: list(
    'Questions',
    object({
      question: text('Question'),
      answer: richtext('Answer'),
      categories: list('Categories', text('Category'), { help: 'Type category names exactly as they appear in the list above.' }),
    }),
    { itemTitle: 'question' }
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('“Book an Assessment”', '“Contact Us”'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── Support ────────────────────────────────────────────────────────────────

export const supportSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      title: heading(),
      body: body(),
      image: optional('Photo', photo('Photo', 'Use a PNG or WebP with a transparent background.'), 'A cut-out filling the right of the card, up to its top and right edges.'),
      ...twoButtons('“Explore Our Support”', '“Contact Us”'),
    },
    'Hero'
  ),
  intro: object({ title: heading(), body: lines(), cta: text('“Our Approach” button label') }, 'Different minds. Different needs.'),
  services: object(
    {
      cta: text('Link label', { help: 'The words on every card’s link (e.g. “Learn More”), unless a card has its own link text.' }),
      items: list(
        'Services',
        object({
          tab: text('Button label', { help: 'The button above the card.' }),
          title: text('Title'),
          subtitle: text('Line under the title'),
          body: body(),
          points: list('Points', text('Point'), { help: 'Shown as bullet points.' }),
          href: text('Link', { placeholder: '/support/adhd-coaching' }),
          linkLabel: text('Link text', { help: 'The words on this card’s link. Leave empty to use the link label above.' }),
          image: optional('Photo', photo('Photo'), 'Fills the right of the card.'),
        }),
        { itemTitle: 'tab', min: 1, help: 'One card at a time; the buttons and dots switch between them.' }
      ),
    },
    'Support services'
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('“Explore Assessments”', '“Get in Touch”'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── Support service pages ──────────────────────────────────────────────────

export const supportServicePageSchema: Field = object({
  comingSoon: comingSoonSchema,
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      title: heading(),
      body: body(),
      image: optional(
        'Photo',
        photo('Photo', 'A PNG or WebP with a transparent background, framed like the current one so the person stands on the card’s bottom-right.'),
        'A cut-out on the right; the head can rise above the card.'
      ),
      ...twoButtons('“Explore Our Support”', '“Contact Us”'),
    },
    'Hero'
  ),
  servicesTitle: text('Heading above the services', { help: 'The services themselves are edited on the Support page.' }),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('“Explore Assessments”', '“Get in Touch”'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── For Professionals ──────────────────────────────────────────────────────

const professionalClosing = object(
  {
    title: heading(),
    body: lines(),
    ...twoButtons('“Make a professional enquiry”', '“Get in Touch”'),
    strokeLeft: select('Left stroke colour', STROKE_TONES),
    strokeRight: select('Right stroke colour', STROKE_TONES),
  },
  'Closing call to action'
);

export const professionalPageSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      tone: select('Card colour', PROFESSIONAL_HERO_TONES),
      title: heading(),
      body: body(),
      image: optional('Photo', photo('Photo'), 'Fills the right of the card.'),
      ...twoButtons('Main', 'Second'),
    },
    'Hero'
  ),
  links: object(
    {
      primary: text('Main button link', { placeholder: '/contact' }),
      secondary: text('Second button link', { placeholder: '/contact' }),
    },
    'Button links',
    'Used by the buttons in the hero and in the card under it.'
  ),
  card: object({ tone: select('Card colour', PROFESSIONAL_CARD_TONES), title: text('Heading'), body: lines() }, 'Card under the hero'),
  closing: professionalClosing,
});

export const professionalsOverviewSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      title: heading(),
      body: body(),
      image: optional('Photo', photo('Photo', 'A PNG or WebP with a transparent background, framed like the current one.'), 'A cut-out on the right; the head can rise above the card.'),
      ...twoButtons('Main', '“Contact Us”'),
    },
    'Hero'
  ),
  services: object(
    {
      title: text('Heading'),
      body: lines(),
      cta: text('Link label', { help: 'The words on every card’s link (e.g. “Learn More”), unless a card has its own link text.' }),
      items: list('Cards', object({ title: heading('Title'), body: body(), href: text('Link', { placeholder: '/for-professionals/schools' }), linkLabel: text('Link text', { help: 'The words on this card’s link. Leave empty to use the link label above.' }) }), {
        itemTitle: 'title',
        min: 1,
        help: 'Three show at a time; the rest are reached with the dots or by swiping.',
      }),
    },
    'Our professional services'
  ),
  closing: professionalClosing,
});

// ── Stories & Impact ───────────────────────────────────────────────────────

export const storiesSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      title: heading(),
      body: lines(),
      image: optional('Photo', photo('Photo', 'A PNG or WebP with a transparent background, framed like the current one.'), 'A cut-out on the right; heads can rise above the card.'),
      ...twoButtons('“Book an Assessment”', '“Speak to Our Team”'),
    },
    'Hero'
  ),
  outcomes: object({ title: text('Heading'), body: lines(), ...twoButtons('“Book an Assessment”', '“Contact Us”') }, 'Outcomes that matter (violet card)'),
  stories: object(
    {
      cta: text('“Read More” link label'),
      items: list(
        'Stories',
        object({
          slug: text('Address', { help: 'The end of the story’s web address, e.g. “adult-adhd-assessment” for /resources/stories/adult-adhd-assessment. Keep it unique.' }),
          title: heading('Title'),
          body: body('Text on the card'),
          author: text('Author'),
          date: text('Date', { placeholder: '2026-12-01', help: 'Year-month-day; shown as “01 December 2026”.' }),
          image: optional('Card photo', photo('Card photo'), 'Across the top of the story’s card.'),
          banner: optional('Banner photo', photo('Banner photo'), 'The wide photo under the title on the story’s page.'),
          article: richtext('Story', { long: true }),
          gallery: list('Gallery', photo('Photo'), { help: 'Shown under the story, three at a time.' }),
        }),
        { itemTitle: 'title', min: 1, help: 'Three show at a time; the rest are reached with the dots or by swiping. Each story has its own page.' }
      ),
    },
    'Stories'
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('“Book an Assessment”', '“Contact Us”'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── Policies & Procedures ──────────────────────────────────────────────────

export const policiesSchema: Field = object({
  label: text('Label', { help: 'The coral label at the top.' }),
  categories: list('Categories', text('Category'), { min: 1, help: 'The filter buttons, in order; the page opens on the first.' }),
  viewLabel: text('“View” button label'),
  updatedLabel: text('“Last updated” label', { help: 'Before the date on each policy’s page.' }),
  emptyText: textarea('Text for a category with no policies', { rows: 2 }),
  items: list(
    'Policies',
    object({
      slug: text('Address', { help: 'The end of the policy’s web address, e.g. “cookie-policy” for /resources/policies-and-procedures/cookie-policy. Keep it unique.' }),
      title: text('Title'),
      summary: richtext('Summary', { help: 'Shown in the list.' }),
      updated: text('Last updated', { placeholder: '2026-12-03', help: 'Year-month-day; shown as “3 December 2026”.' }),
      body: richtext('Policy', { long: true, help: 'Shown on the policy’s own page. Use “Heading” for section titles. Leave empty to use a document or page link instead.' }),
      document: file('Document', 'Used when the policy has no text; the “View” button opens it in a new tab.'),
      href: text('Or a page to open', { placeholder: '/contact', help: 'Used when there’s neither text nor a document. With none of these, the “View” button is hidden.' }),
      categories: list('Categories', text('Category'), { help: 'Type category names exactly as they appear in the list above.' }),
    }),
    { itemTitle: 'title' }
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('“Book an Assessment”', '“Contact Us”'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── Resources ──────────────────────────────────────────────────────────────

export const resourcesSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object(
    {
      title: heading(),
      body: lines(),
      image: optional('Photo', photo('Photo', 'A PNG or WebP with a transparent background, framed like the current one.'), 'A cut-out on the right; the head can rise above the card.'),
      primaryCta: text('“Browse Resources” button label', { help: 'Scrolls down to the categories.' }),
      secondaryCta: text('Second button label'),
      secondaryHref: text('Second button link', { placeholder: '/contact' }),
    },
    'Hero'
  ),
  categories: object(
    {
      title: text('Heading'),
      body: lines(),
      items: list('Category buttons', object({ label: text('Button label'), href: text('Link', { placeholder: '/resources/faqs', help: 'The page the button opens.' }) }, 'Category'), {
        itemTitle: 'label',
        help: 'Shown in rows, centred, in this order.',
      }),
    },
    'Resource categories (coral card)'
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      primaryCta: text('Main button label'),
      primaryHref: text('Main button link', { placeholder: '/book-an-assessment' }),
      secondaryCta: text('Second button label'),
      secondaryHref: text('Second button link', { placeholder: '/contact' }),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── Book an Assessment ─────────────────────────────────────────────────────

export const bookingSchema: Field = object({
  label: text('Label', { help: 'The coral label above the hero.' }),
  hero: object({ title: heading(), body: lines() }, 'Hero'),
  options: list(
    'Booking cards',
    object({
      title: heading('Title'),
      body: body(),
      cta: text('Link label', { placeholder: 'Book an initial consultation' }),
      bookingUrl: embed(
        'Booking form (Semble iframe code)',
        'In Semble, copy this booking’s embed code (it starts with “<iframe”) and paste all of it here. When someone presses the card and accepts the terms and conditions, the form opens in a new tab. Leave it empty to use the link below instead.'
      ),
      href: text('Or link to a page', { placeholder: '/nhs/referral-support', help: 'Used only when there’s no booking form, e.g. for the NHS help forms. Leave both empty to send people to the Contact page.' }),
    }, 'Booking card'),
    { itemTitle: 'title', min: 1, help: 'The coral cards over the bottom of the hero. Three show at a time; the rest are reached with the dots or by swiping.' }
  ),
  terms: object(
    {
      title: text('Heading'),
      body: richtext('Terms and conditions', { long: true, help: 'Shown every time someone presses a booking card. They must tick the box below before the booking form opens.' }),
      checkboxLabel: richtext('Tick box wording', { help: 'Shown next to the tick box. Pressing the words ticks the box; links in it open in a new tab. “Continue to booking” stays locked until it’s ticked.' }),
      continueCta: text('“Continue to booking” button label'),
      cancelCta: text('“Cancel” button label'),
      openedTitle: text('Heading once the booking has opened'),
      openedBody: richtext('Text once the booking has opened'),
      reopenCta: text('“Open the booking page” button label', { help: 'For when the new tab didn’t open.' }),
      closeCta: text('“Close” button label'),
    },
    'Terms and conditions pop-up',
    'Appears when a booking card is pressed. The booking form only opens, in a new tab, after the terms are accepted.'
  ),
  help: object(
    {
      title: text('Heading'),
      body: lines(),
      primaryCta: text('Main button label'),
      primaryHref: text('Main button link', { placeholder: '/assessments' }),
      secondaryCta: text('Second button label'),
      secondaryHref: text('Second button link', { placeholder: '/contact' }),
    },
    'Need help choosing?'
  ),
  assessments: object(
    {
      cta: text('Link label', { help: 'The words on every card’s link (e.g. “Learn More”), unless a card has its own link text.' }),
      soonLabel: text('Label for cards without a link', { help: 'Shown instead of the link on a card whose link is empty, e.g. “Service Coming Soon”.' }),
      items: list(
        'Cards',
        object({ title: heading('Title'), body: body(), href: text('Link', { placeholder: '/assessments/adults/adhd', help: 'Leave empty for a service that isn’t available yet.' }), linkLabel: text('Link text', { help: 'The words on this card’s link. Leave empty to use the link label above.' }) }),
        { itemTitle: 'title', min: 1, help: 'Three show at a time; the rest are reached with the dots or by swiping.' }
      ),
    },
    'Assessment cards (violet)'
  ),
  tagline: textarea('Line under the cards', { rows: 2 }),
  closing: object(
    {
      title: heading(),
      body: lines(),
      primaryCta: text('Main button label'),
      primaryHref: text('Main button link', { placeholder: '/conditions' }),
      secondaryCta: text('Second button label'),
      secondaryHref: text('Second button link', { placeholder: '/contact' }),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

// ── Contact pages ──────────────────────────────────────────────────────────

export const contactSchema: Field = object({
  label: text('Label', { help: 'The coral label at the top.' }),
  intro: object(
    {
      title: text('Heading'),
      body: body(),
      primaryCta: text('Main button label'),
      primaryHref: text('Main button link', { placeholder: '/for-professionals' }),
      secondaryCta: text('Second button label'),
      secondaryHref: text('Second button link', { placeholder: '/book-an-assessment' }),
    },
    'White card'
  ),
  details: object(
    {
      title: text('Heading'),
      phoneLabel: text('“Phone” label'),
      emailLabel: text('“Email” label'),
      email: text('Email address shown'),
      officeLabel: text('“Head Office” label'),
    },
    'Get in Touch card',
    'The phone number, office address and social links are edited in Site settings.'
  ),
  form: object(
    {
      title: text('Heading'),
      body: richtext('Text'),
      nameLabel: text('Name label'),
      emailLabel: text('Email label'),
      phoneLabel: text('Phone label'),
      subjectLabel: text('Subject label'),
      messageLabel: text('Message label'),
      submit: text('Button label'),
      sentTitle: text('Thank-you heading'),
      sentBody: textarea('Thank-you text', { rows: 2, help: '{reference} is replaced with the message’s reference number.' }),
    },
    'Chat to Us form',
    'Messages arrive in Inbox → Contact.'
  ),
  closing: object(
    {
      title: heading(),
      body: lines(),
      ...twoButtons('“Make a professional enquiry”', '“Get in Touch”'),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
    'Closing call to action'
  ),
});

export const careersSchema: Field = object({
  label: text('Label', { help: 'The coral label at the top.' }),
  hero: object({ title: text('Heading'), body: lines(), ...twoButtons('“View Vacancies”', '“Speak to Our Team”') }, 'Hero'),
  why: object({ title: text('Heading'), body: lines(), ...twoButtons('“View Vacancies”', '“Speak to Our Team”') }, 'Why join Nurova Minds?'),
  jobs: object(
    {
      title: text('Heading'),
      listedLabel: text('“Listed” label'),
      statusLabel: text('“Status” label'),
      viewCta: text('“View” button label'),
      applyCta: text('“Apply” button label'),
      emptyText: textarea('Text when there are no vacancies', { rows: 2 }),
      items: list(
        'Vacancies',
        object({
          title: text('Job title'),
          details: text('Details', { placeholder: 'Full Time | Birmingham, UK' }),
          listed: text('Date listed', { placeholder: '2026-12-01', help: 'Year-month-day; shown as e.g. “Listed 3 weeks ago”.' }),
          status: text('Status', { placeholder: 'Open' }),
          description: richtext('Description', { long: true, help: 'Shown when “View” is pressed.' }),
          applyHref: text('“Apply” link', { placeholder: 'mailto:careers@…', help: 'Leave empty to open the contact form with the job title as the subject.' }),
        }),
        { itemTitle: 'title' }
      ),
    },
    'Careers at Nurova'
  ),
});

export const feedbackSchema: Field = object({
  label: text('Label', { help: 'The coral label at the top.' }),
  title: text('Heading'),
  body: body(),
  form: object(
    {
      nameLabel: text('Name label'),
      emailLabel: text('Email label'),
      phoneLabel: text('Phone label'),
      roleLabel: text('“I am a” label'),
      typeLabel: text('“I want to give my” label'),
      messageLabel: text('Message label'),
      requiredPlaceholder: text('Placeholder for required fields'),
      optionalPlaceholder: text('Placeholder for optional fields'),
      messagePlaceholder: text('Message placeholder'),
      submit: text('Button label'),
      sentTitle: text('Thank-you heading'),
      sentBody: textarea('Thank-you text', { rows: 2, help: '{reference} is replaced with the message’s reference number.' }),
    },
    'Form',
    'Messages arrive in Inbox → Feedback.'
  ),
});

// ── NHS forms ──────────────────────────────────────────────────────────────

/** One NHS help form; the questions listed are the ones `defaults` asks. */
export const nhsFormSchema = (defaults: NhsFormContent, inbox: string): Field =>
  object({
    label: text('Label', { help: 'The small label above the card.' }),
    title: text('Heading'),
    body: body(),
    manageCta: text('“Manage your NHS referral” button label', { help: 'Leave empty to hide the button.' }),
    manageHref: text('“Manage your NHS referral” link', { placeholder: 'https://…', help: 'Opens in a new tab.' }),
    fields: object(
      Object.fromEntries(
        Object.entries(defaults.fields).map(([key, f]) => [
          key,
          object({ label: text('Question'), placeholder: text('Placeholder', { help: 'The grey hint inside the empty box, e.g. “*Required” or “Optional”.' }) }, f.label),
        ])
      ),
      'Questions',
      'The questions are fixed, so answers always arrive in the same order. You can change how each one is worded.'
    ),
    notNeededPlaceholder: text('Placeholder when a question doesn’t apply', {
      help: 'Shown instead, e.g. in “Your organisation and role” when someone is filling in the form for themselves.',
    }),
    submit: text('Button label'),
    sent: object(
      {
        title: text('Heading'),
        body: textarea('Text', { rows: 3, help: '{reference} is replaced with the enquiry’s reference number.' }),
        homeCta: text('Button label'),
        homeHref: text('Button link'),
        showManage: bool('Also show the “Manage your NHS referral” button'),
      },
      'Thank-you message',
      `Shown in place of the form once it’s sent. Enquiries arrive in Inbox → ${inbox}.`
    ),
  });
