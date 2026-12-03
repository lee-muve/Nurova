import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PolicyPage } from '@/components/resources/PolicyPage';
import { getSingle } from '@/lib/content/queries';
import { slugify } from '@/lib/slug';
import { toPlainText } from '@/lib/content/rich-text';

/** The policy whose address is `slug`, if it has text to show (from the policies edited on the Policies & Procedures page). */
async function findPolicy(slug: string) {
  const content = await getSingle('policies');
  const policy = content.items.find((p) => slugify(p.slug) === slug && toPlainText(p.body));
  return { content, policy };
}

/** Builds the current policies ahead of time; policies added later in the dashboard render on first visit. */
export async function generateStaticParams() {
  const content = await getSingle('policies');
  return content.items
    .filter((p) => toPlainText(p.body))
    .map((p) => ({ slug: slugify(p.slug) }))
    .filter((p) => p.slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { policy } = await findPolicy((await params).slug);
  if (!policy) return {};
  return { title: policy.title, description: toPlainText(policy.summary) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { content, policy } = await findPolicy((await params).slug);
  if (!policy) notFound();
  return <PolicyPage content={content} policy={policy} />;
}
