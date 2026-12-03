import type { Metadata } from 'next';
import Link from 'next/link';
import { Copy, ExternalLink, LayoutTemplate, Pencil } from 'lucide-react';
import { requireAccess } from '@/lib/auth/dal';
import { listBuiltPages } from '@/lib/content/built-pages';
import { BLOCKS, TEMPLATES, type TemplateKey } from '@/lib/content/blocks';
import { createPage, deletePage, duplicatePage } from '@/lib/admin/page-actions';
import { ConfirmButton } from '@/components/admin/ConfirmButton';

export const metadata: Metadata = { title: 'Page builder' };

export default async function PagesIndex() {
  await requireAccess('content');
  const pages = await listBuiltPages();

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">Page builder</h1>
        <p className="mt-1 max-w-2xl text-sm text-neutral-500">
          Make new pages by stacking ready-made sections in the website’s own style. You’ll see a live preview as you go, and nothing appears on the website until you publish it.
        </p>
      </header>

      <section aria-labelledby="new-page" className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 id="new-page" className="text-lg font-bold">
          Start a new page
        </h2>
        <form action={createPage} className="mt-4 space-y-5">
          <label className="block max-w-md">
            <span className="block text-sm font-semibold">What’s the page called?</span>
            <input
              name="title"
              required
              maxLength={120}
              placeholder="e.g. Book an Assessment"
              className="mt-1.5 h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm focus:border-brand-violet focus:outline-none focus:ring-2 focus:ring-brand-violet/20"
            />
          </label>
          <fieldset>
            <legend className="text-sm font-semibold">Choose a starting layout</legend>
            <p className="mt-0.5 text-xs text-neutral-500">You can add, remove and reorder sections afterwards.</p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {(Object.keys(TEMPLATES) as TemplateKey[]).map((key, i) => {
                const t = TEMPLATES[key];
                return (
                  <label
                    key={key}
                    className="relative flex cursor-pointer flex-col rounded-xl border border-neutral-200 p-4 transition hover:border-brand-violet/50 has-[:checked]:border-brand-violet has-[:checked]:bg-brand-violet/5 has-[:checked]:ring-2 has-[:checked]:ring-brand-violet/20"
                  >
                    <input type="radio" name="template" value={key} defaultChecked={i === 0} className="sr-only" />
                    <span className="font-semibold">{t.label}</span>
                    <span className="mt-1 text-xs leading-snug text-neutral-500">{t.description}</span>
                    {/* A small sketch of the layout: one bar per section. */}
                    <span aria-hidden="true" className="mt-3 flex flex-col gap-1">
                      {t.blocks.map((kind, j) => (
                        <span
                          key={j}
                          title={BLOCKS[kind].label}
                          className={
                            kind === 'hero' || kind === 'photoHero'
                              ? 'h-5 rounded bg-gradient-to-r from-brand-coral to-brand-purple'
                              : kind === 'closing'
                                ? 'h-2.5 rounded bg-brand-pink'
                                : 'h-2.5 rounded bg-neutral-200'
                          }
                        />
                      ))}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand-coral px-5 py-2.5 text-sm font-bold text-white hover:brightness-95">
            <LayoutTemplate className="h-4 w-4" aria-hidden="true" /> Create page
          </button>
        </form>
      </section>

      <section aria-labelledby="your-pages">
        <h2 id="your-pages" className="text-sm font-bold uppercase tracking-wide text-neutral-500">
          Your pages
        </h2>
        {pages.length === 0 ? (
          <p className="mt-2 rounded-xl border border-dashed border-neutral-300 bg-white px-4 py-6 text-sm text-neutral-500">No pages yet. Start one above.</p>
        ) : (
          <ul className="mt-2 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
            {pages.map(({ id, page, updatedAt }) => (
              <li key={id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/builder/${id}`} className="font-semibold hover:text-brand-violet">
                    {page.title}
                  </Link>
                  <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                    <span className={page.published ? 'rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700' : 'rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-700'}>
                      {page.published ? 'Published' : 'Draft'}
                    </span>
                    <span>/{page.slug}</span>
                    <span>· {page.blocks.length} section{page.blocks.length === 1 ? '' : 's'}</span>
                    <span>· Edited {updatedAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/admin/builder/${id}`} className="inline-flex items-center gap-1.5 rounded-full bg-brand-ink px-3.5 py-1.5 text-xs font-bold text-white hover:brightness-110">
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                  </Link>
                  {page.published && (
                    <a href={`/${page.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold hover:bg-neutral-50">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> View
                    </a>
                  )}
                  <form action={duplicatePage.bind(null, id)}>
                    <button type="submit" className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold hover:bg-neutral-50">
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Duplicate
                    </button>
                  </form>
                  <ConfirmButton danger action={deletePage.bind(null, id)} confirm={`Delete “${page.title}”? ${page.published ? 'It will disappear from the website straight away. ' : ''}This can’t be undone.`}>
                    Delete
                  </ConfirmButton>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-xs text-neutral-500">
          Tip: to show a new page in the website’s menu, ask your developer to add it to the menu. You can link to it from any page straight away.
        </p>
      </section>
    </div>
  );
}
