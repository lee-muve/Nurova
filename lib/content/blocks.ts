/**
 * The page builder: pages made in the dashboard from ready-made sections
 * ("blocks"). Each block is one of the site's existing designs (heroes, cards,
 * FAQs, the closing call to action…), so built pages always match the rest of
 * the site. Blocks are edited with the same forms as the other pages, and
 * pages are stored in the content table as `page:<id>`.
 */
import { FAQ_TONES, STROKE_TONES } from './assessments';
import { bool, list, object, optional, photo, richtext, select, text, textarea, type Field, type Photo } from './fields';
import { slugify } from '@/lib/slug';

// ── Shared pieces ──────────────────────────────────────────────────────────

const heading = (label = 'Heading') => textarea(label, { rows: 2, help: 'Press Enter to start a new line (on larger screens).' });

const button = (label: string) =>
  object(
    {
      label: text('Button text', { help: 'Leave empty to hide this button.' }),
      href: text('Goes to', { placeholder: '/contact', help: 'A page on this site such as /contact, or a full web address.' }),
    },
    label
  );

export interface ButtonContent {
  label: string;
  href: string;
}

const ALIGN = { center: 'Centred', left: 'Left' } as const;
const HEADING_COLOURS = { purple: 'Deep purple', violet: 'Violet', coral: 'Coral' } as const;
export const CARD_TONES = { coral: 'Coral', purple: 'Deep purple', violet: 'Violet', lilac: 'Lilac', gradient: 'Gradient' } as const;
export const PHOTO_HERO_TONES = { lilac: 'Lilac', blush: 'Blush', pink: 'Pink', salmon: 'Salmon', violet: 'Violet', purple: 'Deep purple', coral: 'Coral' } as const;
export const CLOSING_STYLES = { spiralSquiggle: 'Spiral left, squiggle right', squiggleSpiral: 'Squiggle left, spiral right', waves: 'Two waves' } as const;
const IMAGE_HEIGHTS = { short: 'Short', medium: 'Medium', tall: 'Tall' } as const;

// ── The blocks ─────────────────────────────────────────────────────────────

interface BlockInfo {
  label: string;
  /** Shown in the “Add a section” picker. */
  description: string;
  /** Picker group. */
  group: 'Tops of pages' | 'Text' | 'Photos and cards' | 'Endings';
  fields: Record<string, Field>;
}

/** Every block, in the order they appear in the picker. */
export const BLOCKS = {
  hero: {
    label: 'Gradient hero',
    description: 'The big coral-to-purple card at the top of a page, with a heading, text, buttons and an optional cut-out photo.',
    group: 'Tops of pages',
    fields: {
      label: text('Label', { help: 'The small coral label above the card. Leave empty to hide it.' }),
      title: heading(),
      body: richtext('Text'),
      primary: button('Main button'),
      secondary: button('Second button'),
      image: optional('Cut-out photo', photo('Photo', 'Use a PNG or WebP with a transparent background.'), 'Stands on the right of the card.'),
    },
  },
  photoHero: {
    label: 'Photo hero',
    description: 'A coloured card with the heading, text and buttons on the left and a photo filling the right.',
    group: 'Tops of pages',
    fields: {
      label: text('Label', { help: 'The small coral label above the card. Leave empty to hide it.' }),
      tone: select('Card colour', PHOTO_HERO_TONES),
      title: heading(),
      body: richtext('Text'),
      primary: button('Main button'),
      secondary: button('Second button'),
      image: optional('Photo', photo('Photo'), 'Fills the right of the card.'),
    },
  },
  text: {
    label: 'Heading and text',
    description: 'A heading with a paragraph or two and optional buttons. Good for introducing a topic.',
    group: 'Text',
    fields: {
      title: heading(),
      body: richtext('Text'),
      align: select('Line up', ALIGN),
      colour: select('Heading colour', HEADING_COLOURS),
      primary: button('Main button'),
      secondary: button('Second button'),
    },
  },
  article: {
    label: 'Long text',
    description: 'Several paragraphs with section headings, lists and links, for detailed information.',
    group: 'Text',
    fields: {
      title: text('Heading', { help: 'Optional.' }),
      body: richtext('Text', { long: true }),
    },
  },
  card: {
    label: 'Coloured card',
    description: 'A heading, text and buttons on a full-width coloured card, to make a message stand out.',
    group: 'Text',
    fields: {
      tone: select('Card colour', CARD_TONES),
      title: heading(),
      body: richtext('Text'),
      align: select('Line up', ALIGN),
      primary: button('Main button'),
      secondary: button('Second button'),
    },
  },
  quote: {
    label: 'Quote',
    description: 'A large quote with a pink brush stroke, and an optional name underneath.',
    group: 'Text',
    fields: {
      text: heading('Quote'),
      name: text('Who said it', { help: 'Optional.' }),
    },
  },
  imageText: {
    label: 'Photo and text',
    description: 'A heading, text and a button on the left, with a large photo on the right.',
    group: 'Photos and cards',
    fields: {
      title: heading(),
      body: richtext('Text'),
      cta: button('Button'),
      image: optional('Photo', photo('Photo'), 'Shown on the right. Without one, the gradient shows instead.'),
    },
  },
  cards: {
    label: 'Row of cards',
    description: 'Three cards side by side (more can be swiped to), each with a title, text, an optional photo and a link.',
    group: 'Photos and cards',
    fields: {
      title: heading('Heading above the cards'),
      body: richtext('Text above the cards', { help: 'Optional.' }),
      tone: select('Card colour', { coral: 'Coral', purple: 'Deep purple', violet: 'Violet', lilac: 'Lilac' }),
      items: list(
        'Cards',
        object({
          title: heading('Title'),
          body: richtext('Text'),
          image: optional('Photo', photo('Photo'), 'Across the top of the card.'),
          linkLabel: text('Link text', { placeholder: 'Learn More', help: 'Leave empty for a card without a link.' }),
          href: text('Link goes to', { placeholder: '/contact' }),
        }),
        { itemTitle: 'title', min: 1 }
      ),
    },
  },
  image: {
    label: 'Wide photo',
    description: 'One photo across the width of the page, with rounded corners.',
    group: 'Photos and cards',
    fields: {
      image: photo('Photo'),
      height: select('Height', IMAGE_HEIGHTS),
      caption: text('Caption', { help: 'Optional. Shown under the photo.' }),
    },
  },
  faq: {
    label: 'Questions and answers',
    description: 'Questions that open to show their answers, on a coloured card.',
    group: 'Text',
    fields: {
      tone: select('Colour', FAQ_TONES),
      title: text('Heading'),
      items: list('Questions', object({ question: text('Question'), answer: richtext('Answer') }), { itemTitle: 'question', min: 1, help: 'The first question starts open.' }),
      cta: button('Button under the questions'),
    },
  },
  form: {
    label: 'Contact form',
    description: 'The “Chat to Us” form. Messages arrive in Inbox → Contact.',
    group: 'Endings',
    fields: {
      title: text('Heading'),
      body: richtext('Text'),
    },
  },
  closing: {
    label: 'Call to action',
    description: 'The closing section with hand-drawn strokes, a heading, text and two buttons. Usually the last section.',
    group: 'Endings',
    fields: {
      title: heading(),
      body: richtext('Text'),
      primary: button('Main button'),
      secondary: button('Second button'),
      style: select('Strokes', CLOSING_STYLES),
      strokeLeft: select('Left stroke colour', STROKE_TONES),
      strokeRight: select('Right stroke colour', STROKE_TONES),
    },
  },
} satisfies Record<string, BlockInfo>;

export type BlockKind = keyof typeof BLOCKS;
export const BLOCK_KINDS = Object.keys(BLOCKS) as BlockKind[];

/** A block as stored: its kind, whether it's hidden, and its fields. */
export type Block = { kind: BlockKind; hidden: boolean } & Record<string, unknown>;

/** One block, for validation and the dashboard forms. `hidden` is switched with the eye button rather than shown in the form. */
const blockField: Field = {
  type: 'union',
  label: 'Section',
  tag: 'kind',
  variants: Object.fromEntries(
    Object.entries(BLOCKS).map(([kind, info]) => [kind, { label: info.label, fields: { ...info.fields, hidden: bool('Hidden') } }])
  ),
};

/** The form for one block, without the `hidden` switch. */
export const blockFormField = (kind: BlockKind): Field => ({ type: 'object', fields: BLOCKS[kind].fields });

// ── Built pages ────────────────────────────────────────────────────────────

export interface BuiltPage {
  title: string;
  /** The page's address without the leading slash, e.g. “book-an-assessment” or “resources/guides”. */
  slug: string;
  /** For search engines and link previews. */
  description: string;
  published: boolean;
  blocks: Block[];
}

export const builtPageSchema: Field = object({
  title: text('Page name', { help: 'Shown in the browser tab and in search results.' }),
  slug: text('Web address', { help: 'The end of the page’s address, e.g. “book-an-assessment”. Use lower-case words joined by hyphens.' }),
  description: textarea('Search engine description', { rows: 3, help: 'One or two sentences shown under the page name in Google results.' }),
  published: bool('Published'),
  blocks: list('Sections', blockField),
});

/** Top-level addresses used by the site itself, which built pages can't take. */
export const RESERVED_SEGMENTS = [
  'about',
  'admin',
  'api',
  'assessments',
  'book-an-assessment',
  'careers',
  'coming-soon',
  'conditions',
  'contact',
  'feedback-and-complaints',
  'for-professionals',
  'home',
  'nhs',
  'resources',
  'right-to-choose',
  'support',
  'images',
  'graphics',
  'fonts',
  '_next',
];

/** A typed address as a clean one: “/Book an Assessment/” → “book-an-assessment”. */
export const normaliseSlug = (value: string) =>
  value
    .split('/')
    .map((part) => slugify(part))
    .filter(Boolean)
    .join('/');

/** Why an address can't be used, or null if it's fine. */
export function slugProblem(slug: string): string | null {
  if (!slug) return 'Please choose a web address for the page.';
  const first = slug.split('/')[0];
  if (RESERVED_SEGMENTS.includes(first)) return `“/${first}” is already used by the website. Please choose a different web address.`;
  return null;
}

// ── Starting points ────────────────────────────────────────────────────────

const PHOTO = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height });
const btn = (label: string, href: string): ButtonContent => ({ label, href });
const NO_BUTTON = btn('', '');

/** Example content for each block, so a new section looks finished straight away. */
export function blockDefaults(kind: BlockKind): Block {
  const block = (fields: Record<string, unknown>): Block => ({ kind, hidden: false, ...fields });
  switch (kind) {
    case 'hero':
      return block({
        label: 'New page',
        title: 'A clear, welcoming\nheading.',
        body: '<p>One or two sentences that tell visitors what this page is about and why it matters to them.</p>',
        primary: btn('Book an Assessment', '/book-an-assessment'),
        secondary: btn('Contact Us', '/contact'),
        image: null,
      });
    case 'photoHero':
      return block({
        label: 'New page',
        tone: 'lilac',
        title: 'A clear, welcoming\nheading.',
        body: '<p>One or two sentences that tell visitors what this page is about and why it matters to them.</p>',
        primary: btn('Book an Assessment', '/book-an-assessment'),
        secondary: btn('Speak to Our Team', '/contact'),
        image: PHOTO('/images/conditions/autism/hero.webp', 'A mother and her laughing toddler cheek to cheek', 1400, 1519),
      });
    case 'text':
      return block({
        title: 'Introduce the topic',
        body: '<p>Explain the main idea in plain language. Keep paragraphs short so the page is easy to read.</p>',
        align: 'center',
        colour: 'purple',
        primary: NO_BUTTON,
        secondary: NO_BUTTON,
      });
    case 'article':
      return block({
        title: '',
        body: '<h2>A section heading</h2><p>Write the details here. You can use <strong>bold</strong>, lists and links.</p><ul><li>A point worth highlighting</li><li>Another useful point</li></ul>',
      });
    case 'card':
      return block({
        tone: 'violet',
        title: 'A message that stands out',
        body: '<p>Use a coloured card for an important point, an offer or a next step.</p>',
        align: 'center',
        primary: btn('Get in Touch', '/contact'),
        secondary: NO_BUTTON,
      });
    case 'quote':
      return block({ text: 'Understanding is the\nfirst step.', name: '' });
    case 'imageText':
      return block({
        title: 'Why choose\nNurova Minds?',
        body: '<p>Describe what makes this service helpful, in a sentence or two.</p>',
        cta: btn('Speak to a Specialist', '/contact'),
        image: PHOTO('/images/assessments/combined/why.webp', 'A mother and daughter doing a jigsaw puzzle together', 1500, 1290),
      });
    case 'cards':
      return block({
        title: 'How we can help',
        body: '',
        tone: 'coral',
        items: [1, 2, 3].map((n) => ({
          title: `Card title ${n}`,
          body: '<p>A short description of this option.</p>',
          image: null,
          linkLabel: 'Learn More',
          href: '/contact',
        })),
      });
    case 'image':
      return block({ image: PHOTO('/images/about/team/hero.webp', 'A clinician taking notes during a session', 2560, 1192), height: 'medium', caption: '' });
    case 'faq':
      return block({
        tone: 'coral',
        title: 'Frequently Asked Questions',
        items: [
          { question: 'Write a question people often ask', answer: '<p>Answer it clearly and briefly.</p>' },
          { question: 'Add another question', answer: '<p>And its answer.</p>' },
        ],
        cta: btn('View All FAQ’s', '/resources/faqs'),
      });
    case 'form':
      return block({ title: 'Chat to Us', body: '<p>Questions about our services? We’d love to hear from you.</p>' });
    case 'closing':
      return block({
        title: 'Ready to take the\nnext step?',
        body: '<p>Explore assessment and support options with Nurova Minds.<br>Chat to one of our clinicians or book an assessment.</p>',
        primary: btn('Book an Assessment', '/book-an-assessment'),
        secondary: btn('Contact Us', '/contact'),
        style: 'spiralSquiggle',
        strokeLeft: 'pink',
        strokeRight: 'pink',
      });
  }
}

/** Ready-made layouts to start a new page from. */
export const TEMPLATES = {
  blank: { label: 'Simple page', description: 'A hero and a closing call to action. Add sections as you go.', blocks: ['hero', 'closing'] },
  service: { label: 'Service page', description: 'For a service or topic: hero, introduction, photo and text, cards, FAQs and a call to action.', blocks: ['photoHero', 'text', 'imageText', 'cards', 'faq', 'closing'] },
  information: { label: 'Information page', description: 'For longer information such as a guide: hero, long text and a call to action.', blocks: ['hero', 'article', 'closing'] },
  contact: { label: 'Form page', description: 'A hero, some text and the contact form.', blocks: ['hero', 'text', 'form'] },
} satisfies Record<string, { label: string; description: string; blocks: BlockKind[] }>;

export type TemplateKey = keyof typeof TEMPLATES;

export const isTemplate = (value: unknown): value is TemplateKey => typeof value === 'string' && Object.hasOwn(TEMPLATES, value);

export const DEFAULT_BUILT_PAGE: BuiltPage = { title: '', slug: '', description: '', published: false, blocks: [] };
