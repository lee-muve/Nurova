/**
 * The Stories & Impact page (/resources/stories) and each story's own page
 * (/resources/stories/<slug>). Defaults are the copy from the designs; the
 * article text and the last two stories are starter copy to review.
 */
import type { StrokeTone } from './assessments';
import type { Photo } from './fields';
import { slugify } from '@/lib/slug';

const photo = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height });

export interface Story {
  /** The story's address: /resources/stories/<slug>. */
  slug: string;
  title: string;
  /** The short text on the story's card. */
  body: string;
  author: string;
  /** Publication date, YYYY-MM-DD; shown as e.g. “01 December 2026”. */
  date: string;
  /** Across the top of the card. */
  image: Photo | null;
  /** The wide photo under the title on the story's page. */
  banner: Photo | null;
  /** The story itself; a blank line starts a new paragraph. */
  article: string;
  /** Photos under the article, three at a time. */
  gallery: Photo[];
}

export interface StoriesContent {
  /** The coral label above the hero (and on each story's page). */
  label: string;
  hero: { title: string; body: string; image: Photo | null; primaryCta: string; secondaryCta: string };
  /** The violet card: heading, text and two buttons, left-aligned. */
  outcomes: { title: string; body: string; primaryCta: string; secondaryCta: string };
  /** The row of story cards, three at a time (also under each story). */
  stories: { cta: string; items: Story[] };
  closing: { title: string; body: string; primaryCta: string; secondaryCta: string; strokeLeft: StrokeTone; strokeRight: StrokeTone };
}

/** A story's address. */
export const storyPath = (slug: string) => `/resources/stories/${slugify(slug)}`;

const GALLERY = Array.from({ length: 5 }, () => photo('/images/stories/gallery-community.webp', 'A group of young people standing by a tuk-tuk', 470, 263));

const AUTHOR = 'Seeantha Odayar';

export const DEFAULT_STORIES: StoriesContent = {
  label: 'Stories',
  hero: {
    title: 'Every journey begins\nwith understanding.',
    body: 'Testimonials should demonstrate clarity, validation, practical\nsupport and a compassionate assessment experience.',
    image: photo('/images/stories/hero.webp', 'Two people sharing a warm hug', 760, 767),
    primaryCta: 'Book an Assessment',
    secondaryCta: 'Speak to Our Team',
  },
  outcomes: {
    title: 'Outcomes that matter',
    body: 'Better self-understanding, access to support, confidence, educational progress, workplace success, stronger\nrelationships and improved wellbeing.',
    primaryCta: 'Book an Assessment',
    secondaryCta: 'Contact Us',
  },
  stories: {
    cta: 'Read More',
    items: [
      {
        slug: 'adult-adhd-assessment',
        title: 'What happens at an adult ADHD\nassessment?',
        body: 'From the first conversation to receiving your report, here’s what to expect, what you might be asked and how you can prepare.',
        author: AUTHOR,
        date: '2026-12-01',
        image: photo('/images/stories/adult-adhd-assessment.webp', 'A young woman smiling while studying at a table with a friend', 524, 294),
        banner: photo('/images/stories/adult-adhd-assessment-banner.webp', 'A young woman smiling while studying at a table with a friend', 1720, 464),
        article:
          'Deciding to seek an ADHD assessment as an adult can bring up a lot of questions. Many people tell us they have wondered about ADHD for years before taking the first step, and that knowing what to expect made the process feel much more manageable.\n\nYour assessment starts with a conversation about what has brought you to us. Before your appointment, we may ask you to complete questionnaires about your attention, focus, organisation and how you manage everyday tasks. If you’re happy for us to, we may also ask someone who knows you well, such as a partner, parent or close friend, to share what they have noticed.\n\nDuring the assessment, your clinician will ask about your experiences growing up and how things are for you now at home, at work or in education. There are no right or wrong answers. It can help to jot down examples beforehand, as it’s easy to forget things on the day.\n\nAfterwards, your clinician will explain their findings and you’ll receive a written report with practical recommendations, whatever the outcome. We’ll also talk you through the support options that are available to you.',
        gallery: GALLERY,
      },
      {
        slug: 'autism-assessment-adult',
        title: 'Exploring an autism assessment\nas an adult',
        body: 'Do you rehearse conversations, mask how you feel or need time alone after socialising? You might be wondering if an autism assessment is right for you.',
        author: AUTHOR,
        date: '2026-12-01',
        image: photo('/images/stories/autism-assessment-adult.webp', 'Parents talking with their daughter at the kitchen table', 524, 294),
        banner: photo('/images/about/team/hero.webp', 'A clinician taking notes during a session', 2560, 1192),
        article:
          'Many autistic adults reach their thirties, forties or later before they start to wonder whether autism might explain their experiences. Some recognise themselves in a friend or family member’s diagnosis; others notice how much energy everyday social situations take.\n\nYou might rehearse conversations before they happen, feel overwhelmed by noise or busy places, or need time on your own to recover after socialising, even when you’ve enjoyed yourself. Many people also describe masking: hiding or adjusting how they naturally respond so they fit in.\n\nAn assessment is a chance to explore these experiences with a clinician who understands how autism can present in adults. We’ll talk about your childhood and your life now, and we can make adjustments so the appointment feels comfortable for you.\n\nWhatever the outcome, you’ll receive a clear explanation of the findings and recommendations to help you move forward.',
        gallery: GALLERY,
      },
      {
        slug: 'asking-for-adjustments',
        title: 'How to ask for adjustments\nbefore your assessment',
        body: 'Find out how to ask your assessment team for written questions, breaks or a clear plan ahead of your appointment.',
        author: AUTHOR,
        date: '2026-12-01',
        image: photo('/images/stories/asking-for-adjustments.webp', 'A young person talking with a clinician on a sofa', 524, 294),
        banner: photo('/images/about/quality/governance.webp', 'A young person laughing while holding a sheet of paper', 1500, 1290),
        article:
          'An assessment should work for you. If something would make your appointment easier, it’s always fine to ask, and the earlier you let us know, the more we can prepare.\n\nCommon adjustments include receiving the questions in writing beforehand, taking breaks during the appointment, having the camera off for part of an online session, or bringing someone with you for support. Some people prefer a quieter time of day or a clear plan of what will happen and when.\n\nYou don’t need to explain or justify what you need. Simply let our team know when you book, or get in touch at any point before your appointment, and we’ll talk through what we can arrange.',
        gallery: GALLERY,
      },
      {
        slug: 'preparing-your-child',
        title: 'Preparing your child for\ntheir assessment',
        body: 'Simple ways to explain what will happen, what to bring and how to help your child feel comfortable on the day.',
        author: AUTHOR,
        date: '2026-12-01',
        image: photo('/images/assessments/children/autism/why.webp', 'A girl playing with shapes at a table while a clinician takes notes', 1500, 1290),
        banner: photo('/images/assessments/children/autism/why.webp', 'A girl playing with shapes at a table while a clinician takes notes', 1500, 1290),
        article:
          'It’s natural for children to feel unsure about meeting someone new. A little preparation can help them feel more relaxed and ready to take part.\n\nTry explaining the assessment in simple, positive terms: they’ll meet someone whose job is to understand how they think, learn and feel, and they might talk, play or do some activities together. Let them know there are no tests to pass and no wrong answers.\n\nOn the day, bring anything that helps your child feel settled, such as a favourite toy, a snack or headphones. If your child has particular needs, let us know in advance so we can plan around them.\n\nAfterwards, we’ll share our findings with you and provide a written report with recommendations for home and school.',
        gallery: GALLERY,
      },
      {
        slug: 'life-after-adhd-diagnosis',
        title: 'Life after an ADHD\ndiagnosis',
        body: 'What a diagnosis can mean for work, relationships and everyday life, and the support that can help you move forward.',
        author: AUTHOR,
        date: '2026-12-01',
        image: photo('/images/assessments/adults/adhd/why.webp', 'A woman going through a form on a tablet with a clinician', 1500, 1290),
        banner: photo('/images/assessments/adults/adhd/why.webp', 'A woman going through a form on a tablet with a clinician', 1500, 1290),
        article:
          'Receiving an ADHD diagnosis can bring relief, clarity and a whole new set of questions. Many people find themselves looking back on past experiences with fresh understanding.\n\nThere’s no single path forward. Some people find that learning more about ADHD is enough to make a difference; others benefit from coaching, therapy, workplace adjustments or exploring whether medication is right for them.\n\nYour report will include recommendations tailored to you, and our team can help you understand your options. Take your time: adjusting to a diagnosis is a process, and support is available whenever you need it.',
        gallery: GALLERY,
      },
    ],
  },
  closing: {
    title: 'Helping individuals build\nconfidence every day.',
    body: 'Explore assessment and support options with Nurova Minds.\nChat to one of our clinicians or book an assessment.',
    primaryCta: 'Book an Assessment',
    secondaryCta: 'Contact Us',
    strokeLeft: 'lavender',
    strokeRight: 'pink',
  },
};
