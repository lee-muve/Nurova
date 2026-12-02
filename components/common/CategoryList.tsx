'use client';

import { useEffect, useRef, useState } from 'react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { slugify } from '@/lib/slug';
import { cn } from '@/lib/utils';

const ALL = '__all__';

/**
 * Category buttons, then the items in the chosen category in a scrolling list
 * with the pink and coral scrollbar (from `lg` up; on smaller screens the list
 * just runs down the page). The chosen category is kept in the address
 * (`?category=right-to-choose`) so it can be linked to. Used by the FAQs and
 * Policies & Procedures pages.
 */
export function CategoryList<T extends { categories: string[] }>({
  id,
  groupLabel,
  categories,
  allLabel,
  items,
  emptyText,
  listHeight,
  listGap = 'xl:u-mt-22',
  className,
  render,
}: {
  /** The list's id. */
  id: string;
  /** What the buttons choose between, for screen readers ("Question categories"). */
  groupLabel: string;
  categories: string[];
  /** A last button that shows every item; without it the list opens on the first category. */
  allLabel?: string;
  items: T[];
  emptyText: string;
  /** The list's height from `xl` up, e.g. `xl:u-h-544`. */
  listHeight: string;
  /** Space between the buttons and the list from `xl` up. */
  listGap?: string;
  className?: string;
  /** Draws the items; `key` changes with the category, to reset open panels. */
  render: (items: T[], key: string) => React.ReactNode;
}) {
  const initial = allLabel ? ALL : (categories[0] ?? ALL);
  const [category, setCategory] = useState(initial);
  const listRef = useRef<HTMLDivElement>(null);

  // Open on the category named in the address, if there is one.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('category');
    const match = wanted && categories.find((c) => slugify(c) === wanted);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the address once, after hydration
    if (match) setCategory(match);
  }, [categories]);

  const choose = (next: string) => {
    setCategory(next);
    listRef.current?.scrollTo({ top: 0 });
    const url = new URL(window.location.href);
    if (next === initial) url.searchParams.delete('category');
    else url.searchParams.set('category', slugify(next));
    window.history.replaceState(null, '', url);
  };

  const shown = category === ALL ? items : items.filter((item) => item.categories.includes(category));
  const buttons = [...categories.map((name) => ({ value: name, label: name })), ...(allLabel ? [{ value: ALL, label: allLabel }] : [])];

  return (
    <div className={className}>
      <div role="group" aria-label={groupLabel}>
        <Stagger onLoad delay={0.3} stagger={0.03} className="flex flex-wrap gap-2 xl:u-gap-x-16 xl:u-gap-y-11">
          {buttons.map((b) => {
            const active = b.value === category;
            return (
              <StaggerItem key={b.value} from="pop">
                <button
                  type="button"
                  onClick={() => choose(b.value)}
                  aria-pressed={active}
                  aria-controls={id}
                  className={cn(
                    'inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                    'xl:u-h-50 xl:u-px-18 xl:u-text-20',
                    active ? 'bg-brand-coral focus-visible:ring-brand-coral' : 'bg-brand-purple hover:bg-brand-violet focus-visible:ring-brand-purple'
                  )}
                >
                  {b.label}
                </button>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <Reveal onLoad from="up" delay={0.5} className={cn('mt-5', listGap)}>
        <div ref={listRef} id={id} aria-live="polite" className={cn('faq-scrollbar lg:max-h-[36rem] lg:overflow-y-auto lg:pr-6 xl:max-h-none xl:u-w-1578 xl:u-pr-40', listHeight)}>
          {shown.length > 0 ? (
            render(shown, category)
          ) : (
            <p className="rounded-[1.75rem] bg-[#ffd4eb] px-5 py-6 text-base text-brand-purple xl:u-rounded-36 xl:u-px-35 xl:u-py-30 xl:u-text-24">{emptyText}</p>
          )}
        </div>
      </Reveal>
    </div>
  );
}
