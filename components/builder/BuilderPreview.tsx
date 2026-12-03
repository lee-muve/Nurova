'use client';

import { useEffect, useState } from 'react';
import type { Block } from '@/lib/content/blocks';
import { PageBlocks } from './PageBlocks';

/** Messages between the page builder and its preview frame. */
export type PreviewMessage =
  | { type: 'nurova-preview:ready' }
  | { type: 'nurova-preview:update'; blocks: Block[]; selected: number | null; scroll: boolean }
  | { type: 'nurova-preview:select'; index: number };

/**
 * The page builder's live preview. It draws whatever the builder sends (not
 * what's saved), so changes show as they're typed. Clicking a section asks the
 * builder to open its settings; links don't navigate and forms don't send.
 */
export function BuilderPreview() {
  const [blocks, setBlocks] = useState<Block[] | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent<PreviewMessage>) => {
      if (e.origin !== window.location.origin || e.data?.type !== 'nurova-preview:update') return;
      setBlocks(e.data.blocks);
      setSelected(e.data.selected);
      if (e.data.scroll && e.data.selected !== null) {
        const index = e.data.selected;
        requestAnimationFrame(() => document.querySelector(`[data-block="${index}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'nurova-preview:ready' } satisfies PreviewMessage, window.location.origin);

    // Keep visitors' clicks inside the preview: no following links, no sending forms.
    const stopLinks = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a')) e.preventDefault();
    };
    const stopForms = (e: SubmitEvent) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    document.addEventListener('click', stopLinks, true);
    document.addEventListener('submit', stopForms, true);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('click', stopLinks, true);
      document.removeEventListener('submit', stopForms, true);
    };
  }, []);

  if (!blocks) return <div className="min-h-[60vh]" />;
  if (!blocks.some((b) => !b.hidden)) {
    return <p className="mx-auto my-40 max-w-md text-center text-lg text-neutral-500">This page has no sections yet. Add one from the panel on the left.</p>;
  }
  return (
    <PageBlocks
      blocks={blocks}
      selected={selected}
      onSelect={(index) => window.parent.postMessage({ type: 'nurova-preview:select', index } satisfies PreviewMessage, window.location.origin)}
    />
  );
}
