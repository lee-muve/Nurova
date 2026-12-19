'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ExternalLink, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ContentEntry {
  key: string;
  label: string;
  description: string;
  path: string;
  /** When it was last saved, if ever. */
  edited: string | null;
}

/** The site's sections, in menu order, matched by the start of each page's address. */
const GROUPS: { label: string; match: (path: string) => boolean }[] = [
  { label: 'Whole site', match: (p) => p === '/' },
  { label: 'Home', match: (p) => p === '/home' },
  { label: 'About', match: (p) => p.startsWith('/about') },
  { label: 'Assessments', match: (p) => p.startsWith('/assessments') },
  { label: 'Conditions', match: (p) => p.startsWith('/conditions') },
  { label: 'Support', match: (p) => p.startsWith('/support') },
  { label: 'Right to Choose', match: (p) => p.startsWith('/right-to-choose') },
  { label: 'For Professionals', match: (p) => p.startsWith('/for-professionals') },
  { label: 'Resources', match: (p) => p.startsWith('/resources') },
  { label: 'Contact', match: (p) => ['/contact', '/careers', '/feedback-and-complaints'].some((x) => p.startsWith(x)) },
  { label: 'Book an Assessment', match: (p) => p.startsWith('/book-an-assessment') },
  { label: 'NHS referrals', match: (p) => p.startsWith('/nhs/') },
];

/** “About › Meet the team” → “Meet the team”: the section is already the group's heading. */
const shortLabel = (label: string) => label.split(' › ').at(-1) ?? label;

/**
 * Website content grouped the way the site's menu is, with a search box, so a
 * page can be found by what it's called on the site.
 */
export function ContentIndex({ entries }: { entries: ContentEntry[] }) {
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const shown = q ? entries.filter((e) => `${e.label} ${e.description} ${e.path}`.toLowerCase().includes(q)) : entries;
    const used = new Set<string>();
    const result = GROUPS.map((g) => {
      const items = shown.filter((e) => !used.has(e.key) && g.match(e.path));
      items.forEach((e) => used.add(e.key));
      return { label: g.label, items };
    });
    const rest = shown.filter((e) => !used.has(e.key));
    if (rest.length) result.push({ label: 'Other', items: rest });
    return result.filter((g) => g.items.length);
  }, [entries, query]);

  return (
    <div className="space-y-8">
      <label className="relative block max-w-md">
        <span className="sr-only">Search pages</span>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a page, e.g. “ADHD” or “team”"
          className="h-11 w-full rounded-full border border-neutral-300 bg-white pl-10 pr-4 text-sm shadow-xs focus:border-brand-violet focus:outline-none focus:ring-2 focus:ring-brand-violet/20"
        />
      </label>

      {groups.length === 0 && <p className="text-sm text-neutral-500">No pages match “{query}”.</p>}

      {groups.map((group) => (
        <section key={group.label}>
          <h2 className="text-sm font-bold uppercase tracking-wide text-neutral-500">{group.label}</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {group.items.map((e) => (
              <li key={e.key} className="group relative flex rounded-xl border border-neutral-200 bg-white transition hover:border-brand-violet/40 hover:shadow-sm">
                <Link href={`/admin/content/${e.key}`} className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-brand-ink group-hover:text-brand-violet">{shortLabel(e.label)}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-neutral-500">{e.description}</span>
                    <span className={cn('mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold', e.edited ? 'bg-emerald-50 text-emerald-700' : 'bg-neutral-100 text-neutral-500')}>
                      {e.edited ? `Edited ${e.edited}` : 'Original copy'}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-neutral-400 group-hover:text-brand-violet" aria-hidden="true" />
                </Link>
                <a
                  href={e.path}
                  target="_blank"
                  rel="noreferrer"
                  title="Open this page on the website"
                  className="absolute right-9 top-3 hidden h-7 w-7 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-brand-ink group-hover:inline-flex"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="sr-only">Open {shortLabel(e.label)} on the website</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
