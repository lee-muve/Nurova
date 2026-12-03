'use server';

import { randomUUID } from 'node:crypto';
import { redirect } from 'next/navigation';
import { updateTag } from 'next/cache';
import { eq } from 'drizzle-orm';
import { db, schema } from '@/lib/db';
import { requireAccess } from '@/lib/auth/dal';
import { ContentValidationError, validate } from '@/lib/content/fields';
import { cleanRichText } from '@/lib/content/sanitize';
import { TEMPLATES, blockDefaults, builtPageSchema, isTemplate, normaliseSlug, slugProblem, type BuiltPage } from '@/lib/content/blocks';
import { PAGES_TAG, listBuiltPages, pageKey } from '@/lib/content/built-pages';

/*
 * The page builder's server actions. Pages are stored in the content table as
 * `page:<id>`. Every action checks access, and saves are validated against the
 * page schema (rich text is cleaned) before they're stored.
 */

const UUID = /^[0-9a-f-]{36}$/i;

export type PageSaveResult = { ok: true; savedAt: string; slug: string } | { ok: false; errors: string[] };

/** A web address no other built page uses: “guide”, then “guide-2”… */
async function uniqueSlug(base: string, exceptId?: string) {
  const taken = new Set((await listBuiltPages()).filter((r) => r.id !== exceptId).map((r) => r.page.slug));
  const root = base || 'new-page';
  let slug = root;
  for (let n = 2; taken.has(slug) || slugProblem(slug); n++) slug = slugProblem(root) ? `page-${root}-${n}` : `${root}-${n}`;
  return slug;
}

async function store(id: string, page: BuiltPage, adminId: string) {
  const now = new Date();
  const key = pageKey(id);
  await db()
    .insert(schema.content)
    .values({ key, data: page, updatedAt: now, updatedBy: adminId })
    .onConflictDoUpdate({ target: schema.content.key, set: { data: page, updatedAt: now, updatedBy: adminId } });
  updateTag(PAGES_TAG);
  return now;
}

/** Starts a new page from a template and opens it in the builder. */
export async function createPage(formData: FormData) {
  const admin = await requireAccess('content');
  const title = String(formData.get('title') ?? '').trim().slice(0, 120) || 'New page';
  const template = formData.get('template');
  const kinds = TEMPLATES[isTemplate(template) ? template : 'blank'].blocks;
  const id = randomUUID();
  const page: BuiltPage = {
    title,
    slug: await uniqueSlug(normaliseSlug(title)),
    description: '',
    published: false,
    blocks: kinds.map((kind) => {
      const block = blockDefaults(kind);
      // The hero starts with the page's name as its label and heading.
      if (kind === 'hero' || kind === 'photoHero') return { ...block, label: title, title };
      return block;
    }),
  };
  await store(id, page, admin.id);
  redirect(`/admin/builder/${id}`);
}

/** Saves the builder's page. `data` comes from the browser, so it's validated and cleaned here. */
export async function savePage(id: string, data: unknown): Promise<PageSaveResult> {
  const admin = await requireAccess('content');
  if (!UUID.test(id)) return { ok: false, errors: ['Unknown page.'] };

  let page: BuiltPage;
  try {
    page = validate(builtPageSchema, data, { cleanRichText }) as BuiltPage;
  } catch (error) {
    if (error instanceof ContentValidationError) return { ok: false, errors: error.issues };
    throw error;
  }

  page.title = page.title.trim() || 'Untitled page';
  page.slug = normaliseSlug(page.slug);
  const problem = slugProblem(page.slug);
  if (problem) return { ok: false, errors: [problem] };
  const clash = (await listBuiltPages()).find((r) => r.id !== id && r.page.slug === page.slug);
  if (clash) return { ok: false, errors: [`Another page (“${clash.page.title}”) already uses /${page.slug}. Please choose a different web address.`] };

  const savedAt = await store(id, page, admin.id);
  return { ok: true, savedAt: savedAt.toISOString(), slug: page.slug };
}

/** Copies a page as an unpublished draft and opens the copy. */
export async function duplicatePage(id: string) {
  const admin = await requireAccess('content');
  if (!UUID.test(id)) return;
  const original = (await listBuiltPages()).find((r) => r.id === id);
  if (!original) return;
  const copyId = randomUUID();
  const title = `Copy of ${original.page.title}`.slice(0, 120);
  await store(copyId, { ...original.page, title, slug: await uniqueSlug(`${original.page.slug}-copy`), published: false }, admin.id);
  redirect(`/admin/builder/${copyId}`);
}

/** Deletes a page. Its address stops working straight away. */
export async function deletePage(id: string) {
  await requireAccess('content');
  if (!UUID.test(id)) return;
  await db().delete(schema.content).where(eq(schema.content.key, pageKey(id)));
  updateTag(PAGES_TAG);
  redirect('/admin/pages');
}
