import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireAccess } from '@/lib/auth/dal';
import { listBuiltPages } from '@/lib/content/built-pages';
import { PageBuilder } from '@/components/admin/PageBuilder';

export const metadata: Metadata = { title: 'Page builder' };

/** The page builder, full screen (outside the dashboard's sidebar) for the most room. */
export default async function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAccess('content');
  const { id } = await params;
  const row = (await listBuiltPages()).find((r) => r.id === id);
  if (!row) notFound();
  return <PageBuilder id={id} initial={row.page} />;
}
