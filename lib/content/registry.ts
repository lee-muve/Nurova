/**
 * Every editable document on the site. The dashboard lists these, the editor
 * uses their schemas, and the site reads them through lib/content/queries.ts.
 *
 * To make a new page editable: add its type and defaults to pages.ts, its
 * schema to schemas.ts, and an entry here. The dashboard picks it up.
 *
 * Muve Futures also has collections (lists of similar pages such as services,
 * stored as `<collection>:<slug>`); copy that part of its registry across when
 * Nurova needs them.
 */
import type { Field } from './fields';
import {
  DEFAULT_ABOUT,
  DEFAULT_APPROACH,
  DEFAULT_HOME,
  DEFAULT_QUALITY,
  DEFAULT_SETTINGS,
  DEFAULT_TEAM_PAGE,
  type AboutContent,
  type ApproachContent,
  type HomeContent,
  type QualityContent,
  type SettingsContent,
  type TeamPageContent,
} from './pages';
import { aboutSchema, approachSchema, homeSchema, qualitySchema, settingsSchema, teamPageSchema } from './schemas';
import {
  DEFAULT_ADULT_ADHD,
  DEFAULT_ADULT_AUTISM,
  DEFAULT_ADULTS_HUB,
  DEFAULT_ASSESSMENTS_OVERVIEW,
  DEFAULT_CHILD_ADHD,
  DEFAULT_CHILD_AUTISM,
  DEFAULT_CHILDREN_HUB,
  DEFAULT_COMBINED,
  type AssessmentHubContent,
  type AssessmentPageContent,
  type AssessmentsOverviewContent,
} from './assessments';
import { assessmentHubSchema, assessmentPageSchema, assessmentsOverviewSchema, conditionPageSchema, faqPageSchema, rightToChooseSchema, supportSchema, supportServicePageSchema, professionalPageSchema, professionalsOverviewSchema, storiesSchema, policiesSchema, contactSchema, careersSchema, feedbackSchema, bookingSchema, resourcesSchema, nhsFormSchema } from './assessment-schemas';
import { DEFAULT_NHS_BOOKING, DEFAULT_NHS_PATHWAYS, DEFAULT_NHS_REFERRAL, type NhsFormContent } from './nhs';
import { DEFAULT_CAREERS, DEFAULT_CONTACT, DEFAULT_FEEDBACK, type CareersContent, type ContactContent, type FeedbackContent } from './contact';
import { DEFAULT_BOOKING, type BookingContent } from './booking';
import { DEFAULT_RESOURCES, type ResourcesContent } from './resources';
import { DEFAULT_POLICIES, type PoliciesContent } from './policies';
import { DEFAULT_STORIES, type StoriesContent } from './stories';
import {
  DEFAULT_PROFESSIONALS_EMPLOYERS,
  DEFAULT_PROFESSIONALS_GP_REFERRALS,
  DEFAULT_PROFESSIONALS_LOCAL_AUTHORITIES,
  DEFAULT_PROFESSIONALS_OVERVIEW,
  DEFAULT_PROFESSIONALS_SCHOOLS,
  type ProfessionalPageContent,
  type ProfessionalsOverviewContent,
} from './professionals';
import {
  DEFAULT_SUPPORT_ADHD_COACHING,
  DEFAULT_SUPPORT_MEDICATION,
  DEFAULT_SUPPORT_PARENT,
  DEFAULT_SUPPORT_POST_DIAGNOSTIC,
  DEFAULT_SUPPORT_THERAPY,
  type SupportServicePageContent,
} from './support-services';
import { DEFAULT_SUPPORT, type SupportContent } from './support';
import { DEFAULT_FAQS, type FaqPageContent } from './faqs';
import { DEFAULT_RIGHT_TO_CHOOSE, type RightToChooseContent } from './right-to-choose';
import {
  DEFAULT_CONDITION_ADHD,
  DEFAULT_CONDITION_AUDHD,
  DEFAULT_CONDITION_AUTISM,
  DEFAULT_CONDITION_DYSLEXIA,
  DEFAULT_CONDITION_DYSPRAXIA,
  DEFAULT_CONDITION_EXECUTIVE_FUNCTION,
  DEFAULT_CONDITIONS_OVERVIEW,
  type ConditionPageContent,
} from './conditions';

interface SingleDef<T> {
  label: string;
  description: string;
  schema: Field;
  defaults: T;
  /** Public page to preview after saving. */
  path: string;
}

export interface SingleTypes {
  settings: SettingsContent;
  home: HomeContent;
  about: AboutContent;
  quality: QualityContent;
  approach: ApproachContent;
  'team-page': TeamPageContent;
  assessments: AssessmentsOverviewContent;
  'assessments-adults': AssessmentHubContent;
  'assessments-children': AssessmentHubContent;
  'assessment-adult-adhd': AssessmentPageContent;
  'assessment-adult-autism': AssessmentPageContent;
  'assessment-child-adhd': AssessmentPageContent;
  'assessment-child-autism': AssessmentPageContent;
  'assessment-combined': AssessmentPageContent;
  conditions: AssessmentsOverviewContent;
  'condition-adhd': ConditionPageContent;
  'condition-audhd': ConditionPageContent;
  'condition-autism': ConditionPageContent;
  'condition-dyslexia': ConditionPageContent;
  'condition-dyspraxia': ConditionPageContent;
  'condition-executive-function': ConditionPageContent;
  'right-to-choose': RightToChooseContent;
  faqs: FaqPageContent;
  support: SupportContent;
  'support-post-diagnostic': SupportServicePageContent;
  'support-adhd-coaching': SupportServicePageContent;
  'support-therapy': SupportServicePageContent;
  'support-medication': SupportServicePageContent;
  'support-parent': SupportServicePageContent;
  professionals: ProfessionalsOverviewContent;
  'professionals-schools': ProfessionalPageContent;
  'professionals-employers': ProfessionalPageContent;
  'professionals-local-authorities': ProfessionalPageContent;
  'professionals-gp-referrals': ProfessionalPageContent;
  stories: StoriesContent;
  policies: PoliciesContent;
  contact: ContactContent;
  careers: CareersContent;
  feedback: FeedbackContent;
  'nhs-pathways': NhsFormContent;
  'nhs-booking': NhsFormContent;
  'nhs-referral': NhsFormContent;
  booking: BookingContent;
  resources: ResourcesContent;
}

/** The five pages that share the assessment template. */
export type AssessmentPageKey = 'assessment-adult-adhd' | 'assessment-adult-autism' | 'assessment-child-adhd' | 'assessment-child-autism' | 'assessment-combined';

export type SingleKey = keyof SingleTypes;

export const SINGLES: { [K in SingleKey]: SingleDef<SingleTypes[K]> } = {
  settings: {
    label: 'Site settings & coming-soon page',
    description: 'Site name, tagline, search engine text, contact details, office address, social links, footer and the coming-soon page.',
    schema: settingsSchema,
    defaults: DEFAULT_SETTINGS,
    path: '/',
  },
  home: { label: 'Home page', description: 'Every section of the home page.', schema: homeSchema, defaults: DEFAULT_HOME, path: '/home' },
  about: { label: 'About page', description: 'Hero, purpose, mission, vision and values, the team and the closing call to action.', schema: aboutSchema, defaults: DEFAULT_ABOUT, path: '/about' },
  quality: {
    label: 'About › Quality & clinical standards',
    description: 'The hero and the clinical governance section.',
    schema: qualitySchema,
    defaults: DEFAULT_QUALITY,
    path: '/about/quality-and-clinical-standards',
  },
  approach: { label: 'About › Our approach', description: 'The hero and the three steps.', schema: approachSchema, defaults: DEFAULT_APPROACH, path: '/about/our-approach' },
  'team-page': {
    label: 'About › Meet the team',
    description: 'The hero and closing call to action. The people themselves are edited on the About page.',
    schema: teamPageSchema,
    defaults: DEFAULT_TEAM_PAGE,
    path: '/about/team',
  },
  assessments: {
    label: 'Assessments overview',
    description: 'The /assessments page: hero, finder, cards, what happens and professional enquiries.',
    schema: assessmentsOverviewSchema,
    defaults: DEFAULT_ASSESSMENTS_OVERVIEW,
    path: '/assessments',
  },
  'assessments-adults': { label: 'Assessments › Adults', description: 'The adult assessments page.', schema: assessmentHubSchema, defaults: DEFAULT_ADULTS_HUB, path: '/assessments/adults' },
  'assessments-children': { label: 'Assessments › Children', description: 'The children assessments page.', schema: assessmentHubSchema, defaults: DEFAULT_CHILDREN_HUB, path: '/assessments/children' },
  'assessment-adult-adhd': { label: 'Assessments › Adult ADHD', description: 'Every section of the page.', schema: assessmentPageSchema, defaults: DEFAULT_ADULT_ADHD, path: '/assessments/adults/adhd' },
  'assessment-adult-autism': { label: 'Assessments › Adult autism', description: 'Every section of the page.', schema: assessmentPageSchema, defaults: DEFAULT_ADULT_AUTISM, path: '/assessments/adults/autism' },
  'assessment-child-adhd': { label: 'Assessments › Child ADHD', description: 'Every section of the page.', schema: assessmentPageSchema, defaults: DEFAULT_CHILD_ADHD, path: '/assessments/children/adhd' },
  'assessment-child-autism': { label: 'Assessments › Child autism', description: 'Every section of the page.', schema: assessmentPageSchema, defaults: DEFAULT_CHILD_AUTISM, path: '/assessments/children/autism' },
  'assessment-combined': { label: 'Assessments › Combined ADHD & autism', description: 'Every section of the page.', schema: assessmentPageSchema, defaults: DEFAULT_COMBINED, path: '/assessments/adhd-and-autism' },
  conditions: {
    label: 'Conditions overview',
    description: 'The /conditions page: hero, finder, condition cards, what happens and professional enquiries.',
    schema: assessmentsOverviewSchema,
    defaults: DEFAULT_CONDITIONS_OVERVIEW,
    path: '/conditions',
  },
  'condition-adhd': { label: 'Conditions › ADHD', description: 'Every section of the page.', schema: conditionPageSchema, defaults: DEFAULT_CONDITION_ADHD, path: '/conditions/adhd' },
  'condition-audhd': { label: 'Conditions › AuDHD', description: 'Every section of the page.', schema: conditionPageSchema, defaults: DEFAULT_CONDITION_AUDHD, path: '/conditions/audhd' },
  'condition-autism': { label: 'Conditions › Autism', description: 'Every section of the page.', schema: conditionPageSchema, defaults: DEFAULT_CONDITION_AUTISM, path: '/conditions/autism' },
  'condition-dyslexia': { label: 'Conditions › Dyslexia', description: 'Every section of the page.', schema: conditionPageSchema, defaults: DEFAULT_CONDITION_DYSLEXIA, path: '/conditions/dyslexia' },
  'condition-dyspraxia': { label: 'Conditions › Dyspraxia', description: 'Every section of the page.', schema: conditionPageSchema, defaults: DEFAULT_CONDITION_DYSPRAXIA, path: '/conditions/dyspraxia' },
  'condition-executive-function': { label: 'Conditions › Executive function', description: 'Every section of the page.', schema: conditionPageSchema, defaults: DEFAULT_CONDITION_EXECUTIVE_FUNCTION, path: '/conditions/executive-function' },
  'right-to-choose': {
    label: 'Right to Choose',
    description: 'Hero, what it is, who can use it, the process, eligibility checks, FAQs and the closing call to action.',
    schema: rightToChooseSchema,
    defaults: DEFAULT_RIGHT_TO_CHOOSE,
    path: '/right-to-choose',
  },
  resources: { label: 'Resources', description: 'The hero, the category buttons and where each one goes, and the closing call to action.', schema: resourcesSchema, defaults: DEFAULT_RESOURCES, path: '/resources' },
  faqs: { label: 'Resources › FAQs', description: 'The categories, every question and answer, and the closing call to action.', schema: faqPageSchema, defaults: DEFAULT_FAQS, path: '/resources/faqs' },
  support: { label: 'Support', description: 'The hero, the support services carousel and the closing call to action.', schema: supportSchema, defaults: DEFAULT_SUPPORT, path: '/support' },
  'support-post-diagnostic': { label: 'Support › Post-Diagnostic Support', description: 'Hero and closing call to action. The services carousel is edited on the Support page.', schema: supportServicePageSchema, defaults: DEFAULT_SUPPORT_POST_DIAGNOSTIC, path: '/support/post-diagnostic-support' },
  'support-adhd-coaching': { label: 'Support › ADHD Coaching', description: 'Hero and closing call to action. The services carousel is edited on the Support page.', schema: supportServicePageSchema, defaults: DEFAULT_SUPPORT_ADHD_COACHING, path: '/support/adhd-coaching' },
  'support-therapy': { label: 'Support › Therapy', description: 'Hero and closing call to action. The services carousel is edited on the Support page.', schema: supportServicePageSchema, defaults: DEFAULT_SUPPORT_THERAPY, path: '/support/therapy' },
  'support-medication': { label: 'Support › ADHD Medication Pathway', description: 'Hero and closing call to action. The services carousel is edited on the Support page.', schema: supportServicePageSchema, defaults: DEFAULT_SUPPORT_MEDICATION, path: '/support/medication-pathway' },
  'support-parent': { label: 'Support › Parent Support', description: 'Hero and closing call to action. The services carousel is edited on the Support page.', schema: supportServicePageSchema, defaults: DEFAULT_SUPPORT_PARENT, path: '/support/parent-support' },
  professionals: { label: 'For Professionals', description: 'The hero, the professional services cards and the closing call to action.', schema: professionalsOverviewSchema, defaults: DEFAULT_PROFESSIONALS_OVERVIEW, path: '/for-professionals' },
  'professionals-schools': { label: 'For Professionals › Schools', description: 'Every section of the page.', schema: professionalPageSchema, defaults: DEFAULT_PROFESSIONALS_SCHOOLS, path: '/for-professionals/schools' },
  'professionals-employers': { label: 'For Professionals › Employers', description: 'Every section of the page.', schema: professionalPageSchema, defaults: DEFAULT_PROFESSIONALS_EMPLOYERS, path: '/for-professionals/employers' },
  'professionals-local-authorities': { label: 'For Professionals › Local Authorities', description: 'Every section of the page.', schema: professionalPageSchema, defaults: DEFAULT_PROFESSIONALS_LOCAL_AUTHORITIES, path: '/for-professionals/local-authorities' },
  'professionals-gp-referrals': { label: 'For Professionals › GP Referrals', description: 'Every section of the page.', schema: professionalPageSchema, defaults: DEFAULT_PROFESSIONALS_GP_REFERRALS, path: '/for-professionals/gp-referrals' },
  stories: { label: 'Resources › Stories & Impact', description: 'The hero, outcomes card, stories and the closing call to action.', schema: storiesSchema, defaults: DEFAULT_STORIES, path: '/resources/stories' },
  policies: { label: 'Resources › Policies & Procedures', description: 'The categories, every policy and its document, and the closing call to action.', schema: policiesSchema, defaults: DEFAULT_POLICIES, path: '/resources/policies-and-procedures' },
  contact: { label: 'Contact', description: 'The two cards, the Chat to Us form and the closing call to action.', schema: contactSchema, defaults: DEFAULT_CONTACT, path: '/contact' },
  careers: { label: 'Contact › Careers', description: 'The hero, why join us and the vacancies.', schema: careersSchema, defaults: DEFAULT_CAREERS, path: '/careers' },
  feedback: { label: 'Contact › Feedback & complaints', description: 'The heading, text and form labels.', schema: feedbackSchema, defaults: DEFAULT_FEEDBACK, path: '/feedback-and-complaints' },
  'nhs-pathways': { label: 'NHS › Local NHS referral pathways', description: 'The heading, text, form questions and thank-you message.', schema: nhsFormSchema(DEFAULT_NHS_PATHWAYS, 'NHS pathways'), defaults: DEFAULT_NHS_PATHWAYS, path: '/nhs/local-referral-pathways' },
  'nhs-booking': { label: 'NHS › NHS appointment booking', description: 'The heading, text, form questions and thank-you message.', schema: nhsFormSchema(DEFAULT_NHS_BOOKING, 'NHS booking help'), defaults: DEFAULT_NHS_BOOKING, path: '/nhs/appointment-booking' },
  'nhs-referral': { label: 'NHS › NHS referral support', description: 'The heading, text, form questions and thank-you message.', schema: nhsFormSchema(DEFAULT_NHS_REFERRAL, 'NHS referral support'), defaults: DEFAULT_NHS_REFERRAL, path: '/nhs/referral-support' },
  booking: { label: 'Book an Assessment', description: 'The booking cards and their Semble forms, the assessment cards and the closing call to action.', schema: bookingSchema, defaults: DEFAULT_BOOKING, path: '/book-an-assessment' },
};

/** Whether `key` names an editable document. Own-property check, so names like "constructor" aren't mistaken for content. */
export const isSingleKey = (key: string): key is SingleKey => Object.hasOwn(SINGLES, key);

/** Cache tags: saving a document refreshes every page that reads it. */
export const contentTag = {
  single: (key: SingleKey) => `content:${key}`,
};
