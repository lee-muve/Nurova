'use client';

import { useEffect, useState, useTransition } from 'react';
import { Check, ChevronDown, ChevronsDownUp, ChevronsUpDown, ExternalLink, Eye, EyeOff, Loader2, Redo2, RotateCw, Undo2 } from 'lucide-react';
import type { Field } from '@/lib/content/fields';
import { saveContent, type SaveResult } from '@/lib/admin/content-actions';
import { FieldEditor, fieldLabel, helpClass } from './editor/fields';
import { DeviceSwitch, PreviewFrame, type Device } from './editor/PreviewFrame';
import { useHistory } from './editor/useHistory';
import { cn } from '@/lib/utils';

type Obj = Record<string, unknown>;

interface Section {
  key: string;
  label: string;
  help?: string;
  /** The schema fields in this section, keyed as in the document. */
  fields: Record<string, Field>;
  /** True when the section is one object field of the document (edited as a whole). */
  wrapped: boolean;
}

/**
 * The document's top-level groups become titled cards ("Hero", "Closing call
 * to action"…). Loose fields at the top (label, heading…) are gathered into a
 * first "Page basics" card, so every field sits in a named section.
 */
function sectionsOf(schema: Field): Section[] {
  if (schema.type !== 'object') return [{ key: 'value', label: fieldLabel(schema) ?? 'Content', fields: { value: schema }, wrapped: false }];
  const loose: Record<string, Field> = {};
  const sections: Section[] = [];
  for (const [key, field] of Object.entries(schema.fields)) {
    if (field.type === 'object' && field.label) sections.push({ key, label: field.label, help: field.help, fields: { [key]: field }, wrapped: true });
    else loose[key] = field;
  }
  return Object.keys(loose).length ? [{ key: '__basics', label: 'Page basics', fields: loose, wrapped: false }, ...sections] : sections;
}

interface ContentEditorProps {
  contentKey: string;
  schema: Field;
  initial: unknown;
  publicPath: string;
}

/** Form editor for one content document, generated from its schema. */
export function ContentEditor({ contentKey, schema, initial, publicPath }: ContentEditorProps) {
  const history = useHistory<unknown>(initial);
  const value = history.value;
  const [dirty, setDirty] = useState(false);
  const [result, setResult] = useState<SaveResult | null>(null);
  const [pending, startTransition] = useTransition();
  const sections = sectionsOf(schema);
  const [closed, setClosed] = useState<Set<string>>(() => new Set());
  const [preview, setPreview] = useState(false);
  const [device, setDevice] = useState<Device>('desktop');
  const [reloadKey, setReloadKey] = useState(0);

  const change = (next: unknown) => {
    history.set(next);
    setDirty(true);
  };

  const save = () =>
    startTransition(async () => {
      const res = await saveContent(contentKey, value);
      setResult(res);
      if (res.ok) {
        setDirty(false);
        setReloadKey((k) => k + 1);
      }
    });

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  // Ctrl/Cmd+S saves. Ctrl/Cmd+Z undoes whole-form changes when not typing (text boxes have their own undo).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (!pending) save();
        return;
      }
      const target = e.target as HTMLElement;
      const typing = target.closest('input, textarea, select, [contenteditable="true"]');
      if (typing) return;
      if (e.key.toLowerCase() === 'z' && !e.shiftKey && history.canUndo) {
        e.preventDefault();
        history.undo();
        setDirty(true);
      } else if ((e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey)) && history.canRedo) {
        e.preventDefault();
        history.redo();
        setDirty(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const obj = (value && typeof value === 'object' ? value : {}) as Obj;
  const toggle = (key: string) =>
    setClosed((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const jumpTo = (key: string) => {
    setClosed((prev) => {
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
    requestAnimationFrame(() => document.getElementById(`section-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const status = pending
    ? 'Saving…'
    : dirty
      ? 'You have unsaved changes'
      : result?.ok
        ? `Saved at ${new Date(result.savedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} — it’s live on the website now`
        : 'All changes saved';

  return (
    <form
      data-wide={preview || undefined}
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      className="space-y-4"
    >
      <div className="sticky top-0 z-30 -mx-4 border-b border-neutral-200 bg-neutral-50/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            disabled={pending || !dirty}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-coral px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:cursor-default disabled:bg-neutral-300 disabled:shadow-none"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
            {pending ? 'Saving…' : 'Save changes'}
          </button>
          <span className="inline-flex rounded-full border border-neutral-200 bg-white">
            <button
              type="button"
              disabled={!history.canUndo}
              onClick={() => {
                history.undo();
                setDirty(true);
              }}
              title="Undo (Ctrl+Z)"
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-l-full px-3 text-xs font-semibold text-brand-ink hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Undo2 className="h-4 w-4" /> Undo
            </button>
            <button
              type="button"
              disabled={!history.canRedo}
              onClick={() => {
                history.redo();
                setDirty(true);
              }}
              title="Redo (Ctrl+Y)"
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-r-full border-l border-neutral-200 px-3 text-xs font-semibold text-brand-ink hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Redo2 className="h-4 w-4" /> Redo
            </button>
          </span>
          <span className={cn('text-xs', dirty ? 'font-semibold text-amber-700' : 'text-neutral-500')} role="status" aria-live="polite">
            {dirty && <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-amber-500 align-middle" aria-hidden="true" />}
            {status}
          </span>
          <span className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreview((p) => !p)}
              aria-pressed={preview}
              className={cn(
                'hidden h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition lg:inline-flex',
                preview ? 'border-brand-ink bg-brand-ink text-white' : 'border-neutral-200 bg-white text-brand-ink hover:bg-neutral-100'
              )}
            >
              {preview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {preview ? 'Hide preview' : 'Show preview'}
            </button>
            <a href={publicPath} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 text-xs font-semibold text-brand-ink hover:bg-neutral-100">
              <ExternalLink className="h-4 w-4" /> Open page
            </a>
          </span>
        </div>

        {/* Jump straight to a part of the page. */}
        {sections.length > 2 && (
          <nav aria-label="Parts of this page" className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs">
            <span className="shrink-0 font-semibold text-neutral-500">Jump to:</span>
            {sections.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => jumpTo(s.key)}
                className="shrink-0 cursor-pointer rounded-full bg-white px-2.5 py-1 font-semibold text-brand-ink ring-1 ring-neutral-200 hover:bg-brand-violet/10 hover:text-brand-violet hover:ring-brand-violet/30"
              >
                {s.label}
              </button>
            ))}
            <span className="ml-auto flex shrink-0 gap-1 pl-2">
              <button type="button" onClick={() => setClosed(new Set())} className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 font-semibold text-neutral-500 hover:text-brand-ink">
                <ChevronsUpDown className="h-3.5 w-3.5" /> Open all
              </button>
              <button
                type="button"
                onClick={() => setClosed(new Set(sections.map((s) => s.key)))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 font-semibold text-neutral-500 hover:text-brand-ink"
              >
                <ChevronsDownUp className="h-3.5 w-3.5" /> Close all
              </button>
            </span>
          </nav>
        )}
      </div>

      {result && !result.ok && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-bold">Your changes weren’t saved. Please fix the following and save again:</p>
          <ul className="mt-1 list-disc pl-5">
            {result.errors.slice(0, 10).map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={cn(preview && 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(420px,46%)] lg:items-start lg:gap-6')}>
        <div className="space-y-4">
          {sections.map((section) => {
            const open = !closed.has(section.key);
            const fields = section.wrapped && section.fields[section.key].type === 'object' ? (section.fields[section.key] as Extract<Field, { type: 'object' }>).fields : section.fields;
            const data = (section.wrapped ? obj[section.key] ?? {} : schema.type === 'object' ? obj : { value }) as Obj;
            const set = (key: string, v: unknown) => {
              if (schema.type !== 'object') return change(v);
              if (section.wrapped) change({ ...obj, [section.key]: { ...data, [key]: v } });
              else change({ ...obj, [key]: v });
            };
            return (
              <section key={section.key} id={`section-${section.key}`} className="scroll-mt-36 rounded-2xl border border-neutral-200 bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => toggle(section.key)}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-5 py-4 text-left hover:bg-neutral-50"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-bold text-brand-ink">{section.label}</span>
                    {section.help && <span className={cn(helpClass, 'block')}>{section.help}</span>}
                  </span>
                  <ChevronDown className={cn('h-5 w-5 shrink-0 text-neutral-400 transition', open && 'rotate-180')} />
                </button>
                {open && (
                  <div className="space-y-5 border-t border-neutral-100 px-5 py-5">
                    {Object.entries(fields).map(([key, field]) => (
                      <FieldEditor key={key} field={field} value={data[key]} onChange={(v) => set(key, v)} depth={1} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {preview && (
          <aside aria-label="Page preview" className="mt-6 hidden lg:sticky lg:top-32 lg:mt-0 lg:block">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
              <div className="flex items-center gap-2 border-b border-neutral-200 bg-white px-3 py-2">
                <DeviceSwitch device={device} onChange={setDevice} />
                <button type="button" onClick={() => setReloadKey((k) => k + 1)} title="Reload preview" className="ml-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100">
                  <RotateCw className="h-4 w-4" />
                </button>
              </div>
              <PreviewFrame key={reloadKey} src={publicPath} device={device} title="Page preview" className="h-[calc(100vh-14rem)]" />
              <p className="border-t border-neutral-200 bg-white px-3 py-2 text-[11px] text-neutral-500">
                {dirty ? 'Showing the last saved version. Save to see your latest changes here.' : 'This is how the page looks on the website.'}
              </p>
            </div>
          </aside>
        )}
      </div>
    </form>
  );
}
