import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageBlocks } from '@/components/builder/PageBlocks';
import { getPublishedPage } from '@/lib/content/built-pages';

/*
 * Pages made with the page builder (Dashboard → Page builder). Every address
 * the site doesn't already have comes here; it shows the published page with
 * that address, or the usual “page not found”.
 */

async function pageFor(params: Promise<{ slug: string[] }>) {
  const { slug } = await params;
  return getPublishedPage(slug.map((s) => decodeURIComponent(s)).join('/'));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const page = await pageFor(params);
  if (!page) return {};
  return { title: page.title, description: page.description || undefined };
}

export default async function BuiltPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const page = await pageFor(params);
  if (!page) notFound();
  return <PageBlocks blocks={page.blocks} />;
}
