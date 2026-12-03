import type { Metadata } from 'next';
import Link from 'next/link';
import { LayoutTemplate } from 'lucide-react';
import { like, not } from 'drizzle-orm';
import { db, schema } from '@/lib/db';
import { requireAccess } from '@/lib/auth/dal';
import { SINGLES, type SingleKey } from '@/lib/content/registry';
import { ContentIndex, type ContentEntry } from '@/components/admin/ContentIndex';

export const metadata: Metadata = { title: 'Website content' };

export default async function ContentPage() {
  await requireAccess('content');
  const rows = await db()
    .select({ key: schema.content.key, updatedAt: schema.content.updatedAt })
    .from(schema.content)
    .where(not(like(schema.content.key, 'page:%')));
  const saved = new Map(rows.map((r) => [r.key, r.updatedAt]));

  const entries: ContentEntry[] = (Object.keys(SINGLES) as SingleKey[]).map((key) => ({
    key,
    label: SINGLES[key].label,
    description: SINGLES[key].description,
    path: SINGLES[key].path,
    edited: saved.get(key)?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) ?? null,
  }));

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Website content</h1>
          <p className="mt-1 max-w-2xl text-sm text-neutral-500">
            Choose a page to change its words, photos and colours. Pages are grouped as they are in the website’s menu. Anything you haven’t edited yet shows the site’s original copy.
          </p>
        </div>
        <Link href="/admin/pages" className="inline-flex items-center gap-2 rounded-full bg-brand-ink px-4 py-2 text-sm font-bold text-white hover:brightness-110">
          <LayoutTemplate className="h-4 w-4" aria-hidden="true" /> Build a new page
        </Link>
      </header>
      <ContentIndex entries={entries} />
    </div>
  );
}
