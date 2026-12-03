import 'server-only';
import { unstable_cache } from 'next/cache';
import { like } from 'drizzle-orm';
import { db, hasDatabase, schema } from '@/lib/db';
import { withDefaults } from './fields';
import { DEFAULT_BUILT_PAGE, type BuiltPage } from './blocks';

/*
 * Read side of the page builder. All built pages are read in one cached query
 * (tagged PAGES_TAG, refreshed whenever a page is saved). Without a database
 * there are no built pages, so the site behaves as before.
 */

export const PAGES_TAG = 'content:pages';

/** The content table key for a built page. */
export const pageKey = (id: string) => `page:${id}`;

export interface BuiltPageRow {
  id: string;
  page: BuiltPage;
  updatedAt: Date;
}

async function readAll(): Promise<BuiltPageRow[]> {
  if (!hasDatabase) return [];
  try {
    const rows = await db()
      .select({ key: schema.content.key, data: schema.content.data, updatedAt: schema.content.updatedAt })
      .from(schema.content)
      .where(like(schema.content.key, 'page:%'));
    return rows.map((r) => ({ id: r.key.slice('page:'.length), page: withDefaults(r.data, DEFAULT_BUILT_PAGE), updatedAt: r.updatedAt }));
  } catch (error) {
    console.error('[pages] Couldn’t load built pages.', error);
    return [];
  }
}

/** Every built page, published or not, newest first. Not cached: for the dashboard. */
export async function listBuiltPages(): Promise<BuiltPageRow[]> {
  return (await readAll()).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
}

/** Published pages for the public site, cached until a page is saved. Dates come back as strings from the cache. */
const publishedPages = unstable_cache(
  async () => (await readAll()).filter((r) => r.page.published).map((r) => ({ id: r.id, page: r.page })),
  ['built-pages', '1'],
  { tags: [PAGES_TAG] }
);

/** The published page at `slug` (e.g. “book-an-assessment”), if any. */
export async function getPublishedPage(slug: string): Promise<BuiltPage | null> {
  return (await publishedPages()).find((r) => r.page.slug === slug)?.page ?? null;
}
