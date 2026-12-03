import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProfessionalPage } from '@/components/professionals/ProfessionalPage';
import { getSingle } from '@/lib/content/queries';
import type { SingleKey } from '@/lib/content/registry';
import { toPlainText } from '@/lib/content/rich-text';

/** Each For Professionals address and its content document. */
const AUDIENCES = {
  schools: 'professionals-schools',
  employers: 'professionals-employers',
  'local-authorities': 'professionals-local-authorities',
  'gp-referrals': 'professionals-gp-referrals',
} as const satisfies Record<string, SingleKey>;

type Audience = keyof typeof AUDIENCES;

const isAudience = (slug: string): slug is Audience => Object.hasOwn(AUDIENCES, slug);

/** Only these addresses exist; anything else under /for-professionals/ is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(AUDIENCES).map((audience) => ({ audience }));
}

export async function generateMetadata({ params }: { params: Promise<{ audience: string }> }): Promise<Metadata> {
  const { audience } = await params;
  if (!isAudience(audience)) return {};
  const content = await getSingle(AUDIENCES[audience]);
  return { title: `${content.label} | For Professionals`, description: toPlainText(content.hero.body) };
}

export default async function Page({ params }: { params: Promise<{ audience: string }> }) {
  const { audience } = await params;
  if (!isAudience(audience)) notFound();
  return <ProfessionalPage content={await getSingle(AUDIENCES[audience])} />;
}
