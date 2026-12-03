'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronRight,
  CircleHelp,
  Columns2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  GripVertical,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Mail,
  Megaphone,
  PanelTop,
  Plus,
  Quote,
  Redo2,
  Settings2,
  Sparkles,
  Square,
  Trash2,
  Type,
  Undo2,
  X,
} from 'lucide-react';
import { BLOCKS, BLOCK_KINDS, blockDefaults, blockFormField, normaliseSlug, slugProblem, type Block, type BlockKind, type BuiltPage } from '@/lib/content/blocks';
import { toPlainText } from '@/lib/content/rich-text';
import { savePage, type PageSaveResult } from '@/lib/admin/page-actions';
import type { PreviewMessage } from '@/components/builder/BuilderPreview';
import { FieldEditor, helpClass, labelClass } from './editor/fields';
import { DeviceSwitch, PreviewFrame, type Device } from './editor/PreviewFrame';
import { useHistory } from './editor/useHistory';
import { cn } from '@/lib/utils';

const ICONS: Record<BlockKind, typeof Type> = {
  hero: Sparkles,
  photoHero: PanelTop,
  text: Type,
  article: FileText,
  card: Square,
  quote: Quote,
  imageText: Columns2,
  cards: LayoutGrid,
  image: ImageIcon,
  faq: CircleHelp,
  form: Mail,
  closing: Megaphone,
};

/** A line of a block's own words, so sections can be told apart in the list. */
function blockSummary(block: Block): string {
  const b = block as Record<string, unknown>;
  for (const key of ['title', 'text', 'label', 'caption']) {
    const v = b[key];
    if (typeof v === 'string' && toPlainText(v)) return toPlainText(v);
  }
  const image = b.image as { alt?: string } | null;
  return image?.alt ?? '';
}

const smallButton =
  'inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-neutral-500 transition hover:bg-neutral-100 hover:text-brand-ink disabled:cursor-not-allowed disabled:opacity-30';

/** The “Add a section” picker. */
function BlockPicker({ onPick, onClose }: { onPick: (kind: BlockKind) => void; onClose: () => void }) {
  const groups = [...new Set(BLOCK_KINDS.map((k) => BLOCKS[k].group))];
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/40 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="picker-title"
        className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="picker-title" className="text-xl font-bold">
              Add a section
            </h2>
            <p className="mt-1 text-sm text-neutral-500">Each section is one of the website’s own designs. Pick one and change its words and photos afterwards.</p>
          </div>
          <button type="button" onClick={onClose} className={smallButton} aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        {groups.map((group, g) => (
          <section key={group} className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wide text-neutral-500">{group}</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BLOCK_KINDS.filter((k) => BLOCKS[k].group === group).map((kind, i) => {
                const Icon = ICONS[kind];
                return (
                  <button
                    key={kind}
                    ref={g === 0 && i === 0 ? first : undefined}
                    type="button"
                    onClick={() => onPick(kind)}
                    className="group flex cursor-pointer gap-3 rounded-2xl border border-neutral-200 p-4 text-left transition hover:border-brand-violet hover:bg-brand-violet/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-coral to-brand-purple text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold group-hover:text-brand-violet">{BLOCKS[kind].label}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-neutral-500">{BLOCKS[kind].description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Trash button that asks for a second click. */
function RemoveBlock({ onRemove }: { onRemove: () => void }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(() => setArmed(false), 3000);
    return () => window.clearTimeout(t);
  }, [armed]);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (armed) onRemove();
        else setArmed(true);
      }}
      title={armed ? 'Click again to remove' : 'Remove section'}
      aria-label={armed ? 'Click again to remove' : 'Remove section'}
      className={cn(smallButton, armed ? 'w-auto gap-1 bg-red-50 px-2 text-xs font-bold text-red-600 hover:bg-red-100' : 'hover:text-red-600')}
    >
      <Trash2 className="h-4 w-4" />
      {armed && 'Remove?'}
    </button>
  );
}

/**
 * The page builder: sections on the left (add, reorder by dragging, hide,
 * duplicate, remove, edit), a live preview on the right that updates as you
 * type, and Save / Publish at the top.
 */
export function PageBuilder({ id, initial, previewSrc = '/admin/builder-preview' }: { id: string; initial: BuiltPage; previewSrc?: string }) {
  const history = useHistory<BuiltPage>(initial);
  const page = history.value;
  const [selected, setSelected] = useState<number | null>(null);
  const [tab, setTab] = useState<'sections' | 'settings'>('sections');
  const [picker, setPicker] = useState<number | null>(null);
  const [device, setDevice] = useState<Device>('desktop');
  const [dirty, setDirty] = useState(false);
  const [result, setResult] = useState<PageSaveResult | null>(null);
  const [savedSlug, setSavedSlug] = useState(initial.slug);
  const [livePublished, setLivePublished] = useState(initial.published);
  const [pending, startTransition] = useTransition();
  const [dragging, setDragging] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const [armed, setArmed] = useState<number | null>(null);

  const frame = useRef<HTMLIFrameElement>(null);
  const ready = useRef(false);
  const scrollNext = useRef(false);

  const change = useCallback(
    (next: BuiltPage) => {
      history.set(next);
      setDirty(true);
    },
    [history]
  );
  const setBlocks = (blocks: Block[]) => change({ ...page, blocks });

  // ── Preview ──
  const send = useCallback(() => {
    const win = frame.current?.contentWindow;
    if (!win || !ready.current) return;
    win.postMessage({ type: 'nurova-preview:update', blocks: page.blocks, selected, scroll: scrollNext.current } satisfies PreviewMessage, window.location.origin);
    scrollNext.current = false;
  }, [page.blocks, selected]);

  useEffect(() => {
    const t = window.setTimeout(send, 80);
    return () => window.clearTimeout(t);
  }, [send]);

  useEffect(() => {
    const onMessage = (e: MessageEvent<PreviewMessage>) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type === 'nurova-preview:ready') {
        ready.current = true;
        send();
      } else if (e.data?.type === 'nurova-preview:select') {
        setSelected(e.data.index);
        setTab('sections');
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [send]);

  const select = (index: number | null) => {
    scrollNext.current = index !== null;
    setSelected(index);
  };

  // ── Saving ──
  const save = (publish?: boolean) =>
    startTransition(async () => {
      const next = publish === undefined ? page : { ...page, published: publish };
      const res = await savePage(id, next);
      setResult(res);
      if (res.ok) {
        history.reset({ ...next, slug: res.slug });
        setSavedSlug(res.slug);
        setLivePublished(next.published);
        setDirty(false);
      }
    });

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === 's') {
        e.preventDefault();
        if (!pending) save();
        return;
      }
      if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable="true"]')) return;
      if (key === 'z' && !e.shiftKey && history.canUndo) {
        e.preventDefault();
        history.undo();
        setDirty(true);
      } else if ((key === 'y' || (key === 'z' && e.shiftKey)) && history.canRedo) {
        e.preventDefault();
        history.redo();
        setDirty(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ── Section actions ──
  const insert = (kind: BlockKind, at: number) => {
    const blocks = [...page.blocks];
    blocks.splice(at, 0, blockDefaults(kind));
    setBlocks(blocks);
    setPicker(null);
    setTab('sections');
    select(at);
  };
  const move = (from: number, to: number) => {
    if (from === to || to < 0 || to >= page.blocks.length) return;
    const blocks = [...page.blocks];
    const [moved] = blocks.splice(from, 1);
    blocks.splice(to, 0, moved);
    setBlocks(blocks);
    if (selected === from) setSelected(to);
  };
  const duplicate = (i: number) => {
    const blocks = [...page.blocks];
    blocks.splice(i + 1, 0, structuredClone(page.blocks[i]));
    setBlocks(blocks);
    select(i + 1);
  };
  const remove = (i: number) => {
    setBlocks(page.blocks.filter((_, j) => j !== i));
    setSelected(null);
  };
  const toggleHidden = (i: number) => setBlocks(page.blocks.map((b, j) => (j === i ? { ...b, hidden: !b.hidden } : b)));

  const current = selected !== null ? page.blocks[selected] : null;
  const slugIssue = slugProblem(normaliseSlug(page.slug));
  const liveUrl = `/${savedSlug}`;

  const confirmLeave = (e: React.MouseEvent) => {
    if (dirty && !window.confirm('You have unsaved changes. Leave without saving?')) e.preventDefault();
  };

  return (
    <div className="flex h-screen flex-col bg-neutral-100 text-brand-ink">
      {/* ── Top bar ── */}
      <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-neutral-200 bg-white px-3 py-2 sm:px-4">
        <Link href="/admin/pages" onClick={confirmLeave} className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-neutral-600 hover:bg-neutral-100 hover:text-brand-ink">
          <ArrowLeft className="h-4 w-4" /> Pages
        </Link>
        <span aria-hidden="true" className="h-6 w-px bg-neutral-200" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{page.title || 'Untitled page'}</p>
          <p className="flex items-center gap-1.5 text-[11px] text-neutral-500">
            <span className={cn('inline-block h-1.5 w-1.5 rounded-full', livePublished ? 'bg-emerald-500' : 'bg-amber-500')} />
            {livePublished ? 'Published' : 'Draft — not on the website yet'}
            {dirty && <span className="font-semibold text-amber-700">· Unsaved changes</span>}
          </p>
        </div>

        <span className="mx-auto hidden md:block">
          <DeviceSwitch device={device} onChange={setDevice} />
        </span>

        <span className="ml-auto flex items-center gap-1.5">
          <span className="inline-flex rounded-full border border-neutral-200">
            <button
              type="button"
              disabled={!history.canUndo}
              onClick={() => {
                history.undo();
                setDirty(true);
              }}
              title="Undo (Ctrl+Z)"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-l-full hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Undo2 className="h-4 w-4" />
              <span className="sr-only">Undo</span>
            </button>
            <button
              type="button"
              disabled={!history.canRedo}
              onClick={() => {
                history.redo();
                setDirty(true);
              }}
              title="Redo (Ctrl+Y)"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-r-full border-l border-neutral-200 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Redo2 className="h-4 w-4" />
              <span className="sr-only">Redo</span>
            </button>
          </span>
          {livePublished && (
            <a href={liveUrl} target="_blank" rel="noreferrer" className="hidden h-9 items-center gap-1.5 rounded-full border border-neutral-200 px-3 text-xs font-semibold hover:bg-neutral-100 sm:inline-flex">
              <ExternalLink className="h-4 w-4" /> View on website
            </a>
          )}
          {livePublished ? (
            <>
              <button
                type="button"
                disabled={pending}
                onClick={() => save(false)}
                className="hidden h-9 cursor-pointer items-center rounded-full px-3 text-xs font-semibold text-neutral-600 hover:bg-neutral-100 sm:inline-flex"
                title="Take the page off the website (it stays here as a draft)"
              >
                Unpublish
              </button>
              <button
                type="button"
                disabled={pending || !dirty}
                onClick={() => save()}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-coral px-4 text-sm font-bold text-white hover:brightness-95 disabled:cursor-default disabled:bg-neutral-300"
              >
                {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                {dirty ? 'Update website' : 'Saved'}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                disabled={pending || !dirty}
                onClick={() => save()}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 text-xs font-bold hover:bg-neutral-50 disabled:cursor-default disabled:opacity-50"
              >
                {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {dirty ? 'Save draft' : 'Draft saved'}
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => save(true)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-brand-coral px-4 text-sm font-bold text-white hover:brightness-95 disabled:opacity-60"
              >
                <Megaphone className="h-4 w-4" /> Publish
              </button>
            </>
          )}
        </span>
      </header>

      {result && !result.ok && (
        <div role="alert" className="shrink-0 border-b border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
          <strong>Not saved.</strong> {result.errors.slice(0, 3).join(' ')}
          <button type="button" onClick={() => setResult(null)} className="ml-3 font-semibold underline">
            Dismiss
          </button>
        </div>
      )}
      {result?.ok && !dirty && (
        <div role="status" className="shrink-0 border-b border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800">
          {livePublished ? (
            <>
              Saved. The page is live at{' '}
              <a href={liveUrl} target="_blank" rel="noreferrer" className="font-semibold underline">
                {liveUrl}
              </a>
              .
            </>
          ) : (
            'Saved as a draft. It isn’t on the website until you publish it.'
          )}
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        {/* ── Left panel ── */}
        <aside className="flex w-full max-w-[26rem] shrink-0 flex-col border-r border-neutral-200 bg-white">
          <div role="tablist" className="flex shrink-0 border-b border-neutral-200 px-2">
            {(
              [
                ['sections', 'Sections', LayoutGrid],
                ['settings', 'Page settings', Settings2],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-3 text-sm font-semibold transition',
                  tab === key ? 'border-brand-violet text-brand-violet' : 'border-transparent text-neutral-500 hover:text-brand-ink'
                )}
              >
                <Icon className="h-4 w-4" /> {label}
                {key === 'settings' && slugIssue && <span className="h-2 w-2 rounded-full bg-red-500" aria-label="needs attention" />}
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {tab === 'settings' ? (
              <div className="space-y-5 p-5">
                <FieldEditor field={{ type: 'text', label: 'Page name', help: 'Shown in the browser tab and in search results.' }} value={page.title} onChange={(v) => change({ ...page, title: String(v) })} />
                <div>
                  <label htmlFor="page-slug" className={labelClass}>
                    Web address
                  </label>
                  <p className={helpClass}>Lower-case words joined by hyphens. Changing it after publishing breaks links people have saved.</p>
                  <div className="mt-1.5 flex items-center overflow-hidden rounded-lg border border-neutral-300 bg-white focus-within:border-brand-violet focus-within:ring-2 focus-within:ring-brand-violet/20">
                    <span className="shrink-0 bg-neutral-50 px-2.5 py-2 text-sm text-neutral-500">yoursite/</span>
                    <input
                      id="page-slug"
                      value={page.slug}
                      onChange={(e) => change({ ...page, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                      onBlur={() => page.slug !== normaliseSlug(page.slug) && change({ ...page, slug: normaliseSlug(page.slug) })}
                      className="min-w-0 flex-1 px-1 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  {slugIssue && <p className="mt-1.5 text-xs font-semibold text-red-600">{slugIssue}</p>}
                </div>
                <FieldEditor
                  field={{ type: 'textarea', label: 'Search engine description', rows: 3, help: 'One or two sentences shown under the page name in Google results.' }}
                  value={page.description}
                  onChange={(v) => change({ ...page, description: String(v) })}
                />
                <div className="rounded-xl bg-neutral-50 p-4 text-sm">
                  <p className="font-semibold">{livePublished ? 'This page is on the website.' : 'This page is a draft.'}</p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {livePublished ? 'Use “Unpublish” at the top to take it off the website.' : 'Use “Publish” at the top when it’s ready. Until then only people signed in to the dashboard can see it here.'}
                  </p>
                </div>
              </div>
            ) : current && selected !== null ? (
              <div>
                <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-neutral-200 bg-white px-3 py-2">
                  <button type="button" onClick={() => setSelected(null)} className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-100">
                    <ArrowLeft className="h-4 w-4" /> All sections
                  </button>
                  <span className="ml-auto flex items-center">
                    <button type="button" className={smallButton} disabled={selected === 0} onClick={() => move(selected, selected - 1)} title="Move up">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button type="button" className={smallButton} disabled={selected === page.blocks.length - 1} onClick={() => move(selected, selected + 1)} title="Move down">
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button type="button" className={smallButton} onClick={() => toggleHidden(selected)} title={current.hidden ? 'Show on the page' : 'Hide from the page'}>
                      {current.hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button type="button" className={smallButton} onClick={() => duplicate(selected)} title="Duplicate">
                      <Copy className="h-4 w-4" />
                    </button>
                    <RemoveBlock onRemove={() => remove(selected)} />
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-coral to-brand-purple text-white">
                      {(() => {
                        const Icon = ICONS[current.kind] ?? Square;
                        return <Icon className="h-4 w-4" />;
                      })()}
                    </span>
                    <div>
                      <h2 className="font-bold">{BLOCKS[current.kind]?.label ?? 'Section'}</h2>
                      <p className="text-xs text-neutral-500">{current.hidden ? 'Hidden — not shown on the page.' : 'Changes show in the preview as you type.'}</p>
                    </div>
                  </div>
                  <div className="mt-5">
                    <FieldEditor
                      field={blockFormField(current.kind)}
                      value={current}
                      onChange={(v) => setBlocks(page.blocks.map((b, j) => (j === selected ? ({ ...(v as Block), kind: b.kind, hidden: b.hidden } as Block) : b)))}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-3">
                <p className="px-2 pb-2 pt-1 text-xs text-neutral-500">Click a section to edit it, or click it in the preview. Drag the handle to reorder.</p>
                <ol className="space-y-1.5">
                  {page.blocks.map((block, i) => {
                    const Icon = ICONS[block.kind] ?? Square;
                    return (
                      <li
                        key={i}
                        draggable={armed === i}
                        onDragStart={(e) => {
                          setDragging(i);
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragOver={(e) => {
                          if (dragging === null) return;
                          e.preventDefault();
                          setOver(i);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (dragging !== null) move(dragging, i);
                          setDragging(null);
                          setOver(null);
                        }}
                        onDragEnd={() => {
                          setDragging(null);
                          setOver(null);
                          setArmed(null);
                        }}
                        className={cn(
                          'group flex items-center gap-1 rounded-xl border bg-white pr-1 transition',
                          block.hidden ? 'border-dashed border-neutral-300 opacity-60' : 'border-neutral-200 hover:border-brand-violet/40 hover:shadow-sm',
                          dragging === i && 'opacity-40',
                          over === i && dragging !== null && dragging !== i && 'ring-2 ring-brand-violet ring-offset-1'
                        )}
                      >
                        <span
                          className="flex h-12 w-7 shrink-0 cursor-grab items-center justify-center text-neutral-300 active:cursor-grabbing"
                          title="Drag to reorder"
                          onMouseDown={() => setArmed(i)}
                          onMouseUp={() => setArmed(null)}
                        >
                          <GripVertical className="h-4 w-4" />
                        </span>
                        <button type="button" onClick={() => select(i)} className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 py-2 text-left">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-brand-violet group-hover:bg-brand-violet/10">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold">{BLOCKS[block.kind]?.label ?? 'Section'}</span>
                            <span className="block truncate text-xs text-neutral-500">{block.hidden ? 'Hidden' : blockSummary(block) || '—'}</span>
                          </span>
                        </button>
                        <button type="button" className={cn(smallButton, 'opacity-0 group-hover:opacity-100 focus:opacity-100')} onClick={() => toggleHidden(i)} title={block.hidden ? 'Show on the page' : 'Hide from the page'}>
                          {block.hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                        <button type="button" className={cn(smallButton, 'opacity-0 group-hover:opacity-100 focus:opacity-100')} onClick={() => setPicker(i + 1)} title="Add a section below">
                          <Plus className="h-4 w-4" />
                        </button>
                        <ChevronRight className="h-4 w-4 shrink-0 text-neutral-300" aria-hidden="true" />
                      </li>
                    );
                  })}
                </ol>
                {page.blocks.length === 0 && <p className="mt-2 rounded-xl border border-dashed border-neutral-300 px-4 py-8 text-center text-sm text-neutral-500">This page is empty. Add your first section.</p>}
                <button
                  type="button"
                  onClick={() => setPicker(page.blocks.length)}
                  className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-violet/40 py-3 text-sm font-bold text-brand-violet transition hover:border-brand-violet hover:bg-brand-violet/5"
                >
                  <Plus className="h-4 w-4" /> Add a section
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* ── Preview ── */}
        <main className="hidden min-w-0 flex-1 flex-col p-4 md:flex">
          <PreviewFrame ref={frame} src={previewSrc} device={device} title="Live preview of the page" className="min-h-0 flex-1" />
          <p className="mt-2 text-center text-[11px] text-neutral-500">Live preview — shows your changes as you make them. Click any part of the page to edit it.</p>
        </main>
      </div>

      {picker !== null && <BlockPicker onPick={(kind) => insert(kind, picker)} onClose={() => setPicker(null)} />}
    </div>
  );
}
