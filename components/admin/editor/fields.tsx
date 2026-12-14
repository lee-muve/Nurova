'use client';

import { useEffect, useId, useState } from 'react';
import { AlertTriangle, ArrowDown, ArrowUp, CalendarCheck, Check, ChevronRight, Copy, ExternalLink, GripVertical, Plus, Trash2 } from 'lucide-react';
import { embedSource, embedStatus } from '@/lib/content/embed';
import { emptyValue, type Field, type Photo } from '@/lib/content/fields';
import { toPlainText } from '@/lib/content/rich-text';
import { FileInput, ImageUrlInput, PhotoInput, inputClass } from '../MediaInputs';
import { RichTextEditor } from '../RichTextEditor';
import { cn } from '@/lib/utils';

/*
 * One editor control per field type, generated from a content schema
 * (lib/content/fields.ts). Used by the page editors and the page builder.
 * Written for people who aren't technical: plain labels, colour swatches
 * instead of colour names, switches instead of checkboxes, and lists that can
 * be dragged into order.
 */

type Value = unknown;
type Obj = Record<string, unknown>;

export const labelClass = 'block text-sm font-semibold text-brand-ink';
export const helpClass = 'mt-0.5 text-xs leading-snug text-neutral-500';
const iconButton =
  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-neutral-500 transition hover:bg-neutral-100 hover:text-brand-ink disabled:cursor-not-allowed disabled:opacity-30';

/** Colours behind the colour choices in the schemas, so they can be shown as swatches. */
const SWATCHES: Record<string, string> = {
  coral: '#F75658',
  purple: '#6C069A',
  violet: '#A43AE2',
  lavender: '#C16EF3',
  lilac: '#DEB0FA',
  pink: '#FEBCE0',
  salmon: '#FC8E8F',
  blush: '#FFD6D6',
  coralSoft: 'linear-gradient(135deg,#F75658 50%,#FFA9AA 50%)',
  gradient: 'linear-gradient(135deg,#FF6250,#6C069A)',
  white: '#FFFFFF',
};

export function fieldLabel(field: Field): string | undefined {
  return 'label' in field ? field.label : undefined;
}

/** Short summary of a list item for its collapsed row. */
function itemSummary(field: Extract<Field, { type: 'list' }>, item: Value, index: number): string {
  if (typeof item === 'string') return toPlainText(item).slice(0, 80) || `Item ${index + 1}`;
  if (item && typeof item === 'object') {
    const o = item as Obj;
    const title = (field.itemTitle && o[field.itemTitle]) || o.title || o.label || o.heading || o.question;
    if (field.item.type === 'union') {
      const variant = field.item.variants[String(o[field.item.tag])]?.label;
      return [variant, typeof title === 'string' ? toPlainText(title) : ''].filter(Boolean).join(': ') || `Item ${index + 1}`;
    }
    if (typeof title === 'string' && title.trim()) return toPlainText(title).slice(0, 80);
    if (field.item.type === 'photo' && typeof o.alt === 'string' && o.alt) return o.alt.slice(0, 80);
  }
  return `Item ${index + 1}`;
}

/** The first embed field in a list item, for the badge on its collapsed row. */
function itemEmbed(field: Extract<Field, { type: 'list' }>, item: Value): { value: unknown } | null {
  if (field.item.type !== 'object' || !item || typeof item !== 'object') return null;
  const entry = Object.entries(field.item.fields).find(([, f]) => f.type === 'embed');
  return entry ? { value: (item as Obj)[entry[0]] } : null;
}

/** "Booking form added" / "No booking form yet" on a list row, so missing ones stand out without opening each item. */
function EmbedBadge({ value }: { value: unknown }) {
  const status = embedStatus(value);
  const styles = {
    ok: ['bg-emerald-50 text-emerald-700', 'Form added'],
    empty: ['bg-amber-50 text-amber-700', 'No form yet'],
    invalid: ['bg-red-50 text-red-700', 'Form code needs fixing'],
  } as const;
  const [cls, text] = styles[status];
  return <span className={cn('hidden shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold sm:inline', cls)}>{text}</span>;
}

/**
 * Where an editor pastes the embed code for a form from another site (a
 * Semble booking form). It says straight away whether the code is usable,
 * shows which site the form comes from and offers a link to try it.
 */
function EmbedField({ field, value, onChange, id }: { field: Extract<Field, { type: 'embed' }>; value: string; onChange: (v: string) => void; id: string }) {
  const status = embedStatus(value);
  const src = embedSource(value);
  return (
    <div className="rounded-xl border-2 border-brand-violet/30 bg-brand-violet/[0.04] p-4">
      <label htmlFor={id} className={cn(labelClass, 'flex items-center gap-2')}>
        <CalendarCheck className="h-4 w-4 text-brand-violet" aria-hidden="true" />
        {field.label}
      </label>
      {field.help && <p className={helpClass}>{field.help}</p>}
      <textarea
        id={id}
        rows={4}
        spellCheck={false}
        placeholder={'<iframe src="https://online-booking.semble.io/?token=…" width="100%" height="800" …></iframe>'}
        className={cn(inputClass, 'mt-2 resize-y bg-white font-mono text-xs leading-relaxed')}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-status`}
      />
      <div id={`${id}-status`} aria-live="polite" className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        {status === 'ok' && src && (
          <>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <Check className="h-3.5 w-3.5" aria-hidden="true" /> Form found ({new URL(src).hostname})
            </span>
            <a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand-violet hover:underline">
              Try it in a new tab <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <button type="button" onClick={() => onChange('')} className="cursor-pointer font-semibold text-neutral-500 hover:text-red-600 hover:underline">
              Remove
            </button>
          </>
        )}
        {status === 'empty' && <span className="text-neutral-500">No form yet. Until one is added, this card goes to the Contact page.</span>}
        {status === 'invalid' && (
          <span className="inline-flex items-center gap-1 font-semibold text-red-700">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> No web address starting “https://” found. Paste the whole code you were given.
          </span>
        )}
      </div>
    </div>
  );
}

/** A switch, for yes/no choices and things that can be turned off. */
function Switch({ checked, onChange, label, labelledBy }: { checked: boolean; onChange: (v: boolean) => void; label?: string; labelledBy?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-labelledby={labelledBy}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet focus-visible:ring-offset-2',
        checked ? 'bg-brand-violet' : 'bg-neutral-300'
      )}
    >
      <span className={cn('inline-block h-5 w-5 rounded-full bg-white shadow transition', checked ? 'translate-x-5.5' : 'translate-x-0.5')} />
    </button>
  );
}

function Labelled({ field, id, children }: { field: Field; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label id={`${id}-label`} htmlFor={id} className={labelClass}>
        {fieldLabel(field)}
      </label>
      {'help' in field && field.help && <p className={helpClass}>{field.help}</p>}
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

/** A choice between options: swatches for colours, buttons for a few options, otherwise a dropdown. */
function SelectField({ field, value, onChange, id }: { field: Extract<Field, { type: 'select' }>; value: string; onChange: (v: string) => void; id: string }) {
  const colours = field.options.every((o) => SWATCHES[o.value]);
  if (colours) {
    return (
      <div role="radiogroup" aria-labelledby={`${id}-label`} className="flex flex-wrap gap-2">
        {field.options.map((o) => {
          const on = value === o.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.value)}
              className={cn(
                'group inline-flex cursor-pointer items-center gap-2 rounded-full border bg-white py-1 pl-1 pr-3 text-xs font-semibold transition',
                on ? 'border-brand-ink ring-2 ring-brand-ink/15' : 'border-neutral-200 hover:border-neutral-400'
              )}
            >
              <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/10" style={{ background: SWATCHES[o.value] }}>
                {on && <Check className={cn('h-4 w-4', ['lilac', 'pink', 'blush', 'white'].includes(o.value) ? 'text-brand-ink' : 'text-white')} strokeWidth={3} aria-hidden="true" />}
              </span>
              {o.label}
            </button>
          );
        })}
      </div>
    );
  }
  if (field.options.length <= 4 && field.options.every((o) => o.label.length <= 40)) {
    return (
      <div role="radiogroup" aria-labelledby={`${id}-label`} className="inline-flex flex-wrap gap-1 rounded-xl bg-neutral-100 p-1">
        {field.options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              'cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition',
              value === o.value ? 'bg-white text-brand-ink shadow-sm' : 'text-neutral-600 hover:text-brand-ink'
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    );
  }
  return (
    <select id={id} className={cn(inputClass, 'max-w-sm')} value={value} onChange={(e) => onChange(e.target.value)}>
      {field.options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

/** The editor for one field (and, through objects and lists, everything inside it). */
export function FieldEditor({ field, value, onChange, depth = 0 }: { field: Field; value: Value; onChange: (v: Value) => void; depth?: number }) {
  const id = useId();
  switch (field.type) {
    case 'text':
      return (
        <Labelled field={field} id={id}>
          <input id={id} type="text" className={inputClass} value={String(value ?? '')} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
        </Labelled>
      );
    case 'textarea':
      return (
        <Labelled field={field} id={id}>
          <textarea id={id} className={cn(inputClass, 'resize-y leading-relaxed')} rows={field.rows ?? 3} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} />
        </Labelled>
      );
    case 'embed':
      return <EmbedField field={field} value={String(value ?? '')} onChange={onChange} id={id} />;
    case 'richtext':
      return (
        <div>
          <span id={`${id}-label`} className={labelClass}>
            {field.label}
          </span>
          {field.help && <p className={helpClass}>{field.help}</p>}
          <div className="mt-1.5">
            <RichTextEditor value={String(value ?? '')} onChange={onChange} long={field.long} labelledBy={`${id}-label`} />
          </div>
        </div>
      );
    case 'number':
      return (
        <Labelled field={field} id={id}>
          <input id={id} type="number" className={cn(inputClass, 'max-w-32')} value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} />
        </Labelled>
      );
    case 'boolean':
      return (
        <div className="flex items-start gap-3">
          <Switch checked={Boolean(value)} onChange={onChange} labelledBy={`${id}-label`} />
          <span>
            <span id={`${id}-label`} className="text-sm font-semibold text-brand-ink">
              {field.label}
            </span>
            {field.help && <span className={cn(helpClass, 'block')}>{field.help}</span>}
          </span>
        </div>
      );
    case 'select':
      return (
        <Labelled field={field} id={id}>
          <SelectField field={field} value={String(value ?? '')} onChange={onChange} id={id} />
        </Labelled>
      );
    case 'imageUrl':
      return (
        <Labelled field={field} id={id}>
          <ImageUrlInput value={String(value ?? '')} onChange={onChange} />
        </Labelled>
      );
    case 'photo':
      return (
        <Labelled field={field} id={id}>
          <PhotoInput value={value as Photo} onChange={onChange} />
        </Labelled>
      );
    case 'file':
      return (
        <Labelled field={field} id={id}>
          <FileInput value={String(value ?? '')} onChange={onChange} />
        </Labelled>
      );
    case 'object':
      return <ObjectEditor field={field} value={value} onChange={onChange} depth={depth} />;
    case 'optional': {
      const on = value !== null && value !== undefined;
      return (
        <div className={cn('rounded-xl border p-3.5 transition', on ? 'border-neutral-200 bg-white' : 'border-dashed border-neutral-300 bg-neutral-50/50')}>
          <div className="flex items-start gap-3">
            <Switch checked={on} onChange={(next) => onChange(next ? emptyValue(field.field) : null)} labelledBy={`${id}-label`} />
            <span>
              <span id={`${id}-label`} className="text-sm font-semibold text-brand-ink">
                {field.label}
              </span>
              <span className={cn(helpClass, 'block')}>{on ? field.help : 'Turned off — switch on to add it.'}</span>
            </span>
          </div>
          {on && (
            <div className="mt-3.5">
              <FieldEditor field={field.field.type === 'photo' ? { ...field.field, label: '' } : field.field} value={value} onChange={onChange} depth={depth + 1} />
            </div>
          )}
        </div>
      );
    }
    case 'list':
      return <ListEditor field={field} value={value} onChange={onChange} depth={depth} />;
    case 'union':
      return <UnionEditor field={field} value={value} onChange={onChange} depth={depth} />;
  }
}

export function ObjectEditor({ field, value, onChange, depth }: { field: Extract<Field, { type: 'object' }>; value: Value; onChange: (v: Value) => void; depth: number }) {
  const obj = (value && typeof value === 'object' ? value : {}) as Obj;
  const inner = (
    <div className="space-y-5">
      {Object.entries(field.fields).map(([key, sub]) => (
        <FieldEditor key={key} field={sub} value={obj[key]} onChange={(v) => onChange({ ...obj, [key]: v })} depth={depth + 1} />
      ))}
    </div>
  );
  if (depth === 0 || !field.label) return inner;
  return (
    <fieldset className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-4">
      <legend className="px-1 text-sm font-bold text-brand-ink">{field.label}</legend>
      {field.help && <p className={cn(helpClass, 'mb-3')}>{field.help}</p>}
      {inner}
    </fieldset>
  );
}

/** A trash button that asks for a second click, so nothing is removed by accident. */
function RemoveButton({ onRemove, disabled }: { onRemove: () => void; disabled?: boolean }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(() => setArmed(false), 3000);
    return () => window.clearTimeout(t);
  }, [armed]);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        if (armed) onRemove();
        else setArmed(true);
      }}
      aria-label={armed ? 'Click again to remove' : 'Remove'}
      title={armed ? 'Click again to remove' : 'Remove'}
      className={cn(iconButton, armed ? 'w-auto gap-1 bg-red-50 px-2 text-xs font-bold text-red-600 hover:bg-red-100 hover:text-red-700' : 'hover:text-red-600')}
    >
      <Trash2 className="h-4 w-4" />
      {armed && 'Remove?'}
    </button>
  );
}

export function ListEditor({ field, value, onChange, depth }: { field: Extract<Field, { type: 'list' }>; value: Value; onChange: (v: Value) => void; depth: number }) {
  const items = Array.isArray(value) ? value : [];
  const simple = field.item.type === 'text' || field.item.type === 'textarea';
  const atMax = field.max !== undefined && items.length >= field.max;
  const atMin = field.min !== undefined && items.length <= field.min;
  const [open, setOpen] = useState<number | null>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  // Only the grip starts a drag, so selecting text in the fields still works.
  const [armed, setArmed] = useState<number | null>(null);
  const noun = simple ? 'line' : (fieldLabel(field.item) || 'item').toLowerCase();

  const move = (from: number, to: number) => {
    if (from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
    if (open === from) setOpen(to);
  };

  const dragProps = (i: number) => ({
    draggable: armed === i,
    onDragStart: (e: React.DragEvent) => {
      setDragging(i);
      e.dataTransfer.effectAllowed = 'move';
    },
    onDragOver: (e: React.DragEvent) => {
      if (dragging === null) return;
      e.preventDefault();
      setOver(i);
    },
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      if (dragging !== null) move(dragging, i);
      setDragging(null);
      setOver(null);
    },
    onDragEnd: () => {
      setDragging(null);
      setOver(null);
      setArmed(null);
    },
  });

  const controls = (i: number) => (
    <span className="flex shrink-0 items-center" onClick={(e) => e.stopPropagation()}>
      <button type="button" className={iconButton} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label="Move up" title="Move up">
        <ArrowUp className="h-4 w-4" />
      </button>
      <button type="button" className={iconButton} disabled={i === items.length - 1} onClick={() => move(i, i + 1)} aria-label="Move down" title="Move down">
        <ArrowDown className="h-4 w-4" />
      </button>
      {!simple && (
        <button
          type="button"
          className={iconButton}
          disabled={atMax}
          onClick={() => onChange([...items.slice(0, i + 1), structuredClone(items[i]), ...items.slice(i + 1)])}
          aria-label="Duplicate"
          title="Duplicate"
        >
          <Copy className="h-4 w-4" />
        </button>
      )}
      <RemoveButton disabled={atMin} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
    </span>
  );

  return (
    <div>
      <span className={labelClass}>{field.label}</span>
      {field.help && <p className={helpClass}>{field.help}</p>}
      <ol className="mt-2 space-y-2">
        {items.map((item, i) => (
          <li
            key={i}
            {...dragProps(i)}
            className={cn('rounded-xl transition', dragging === i && 'opacity-40', over === i && dragging !== null && dragging !== i && 'ring-2 ring-brand-violet ring-offset-2')}
          >
            {simple ? (
              <div className="flex items-start gap-1.5">
                <span className="mt-2 flex w-6 shrink-0 cursor-grab items-center justify-center text-neutral-300 active:cursor-grabbing" title="Drag to reorder" onMouseDown={() => setArmed(i)} onMouseUp={() => setArmed(null)}>
                  <GripVertical className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  {field.item.type === 'textarea' ? (
                    <textarea className={cn(inputClass, 'resize-y')} rows={field.item.rows ?? 2} value={String(item ?? '')} onChange={(e) => onChange(items.map((v, j) => (j === i ? e.target.value : v)))} />
                  ) : (
                    <input type="text" className={inputClass} value={String(item ?? '')} onChange={(e) => onChange(items.map((v, j) => (j === i ? e.target.value : v)))} />
                  )}
                </div>
                {controls(i)}
              </div>
            ) : (
              <div className={cn('rounded-xl border bg-white', open === i ? 'border-brand-violet/40 shadow-sm' : 'border-neutral-200')}>
                <div className="flex items-center gap-1 px-1.5 py-1">
                  <span className="flex w-6 shrink-0 cursor-grab items-center justify-center text-neutral-300 active:cursor-grabbing" title="Drag to reorder" onMouseDown={() => setArmed(i)} onMouseUp={() => setArmed(null)}>
                    <GripVertical className="h-4 w-4" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-md py-1.5 text-left hover:text-brand-violet"
                  >
                    <ChevronRight className={cn('h-4 w-4 shrink-0 text-neutral-400 transition', open === i && 'rotate-90')} />
                    <span className="truncate text-sm font-semibold text-brand-ink">{itemSummary(field, item, i)}</span>
                  </button>
                  {(() => {
                    const embedded = itemEmbed(field, item);
                    return embedded && <EmbedBadge value={embedded.value} />;
                  })()}
                  {controls(i)}
                </div>
                {open === i && (
                  <div className="border-t border-neutral-100 p-4">
                    <FieldEditor
                      field={{ ...field.item, ...(field.item.type === 'object' ? { label: undefined } : {}) } as Field}
                      value={item}
                      onChange={(v) => onChange(items.map((x, j) => (j === i ? v : x)))}
                      depth={depth + 2}
                    />
                  </div>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
      {items.length === 0 && <p className="mt-2 rounded-lg border border-dashed border-neutral-300 px-3 py-3 text-xs text-neutral-500">Nothing here yet.</p>}
      <button
        type="button"
        disabled={atMax}
        onClick={() => {
          onChange([...items, emptyValue(field.item)]);
          if (!simple) setOpen(items.length);
        }}
        className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-neutral-400 px-3.5 py-1.5 text-xs font-semibold text-brand-ink transition hover:border-brand-violet hover:bg-brand-violet/5 hover:text-brand-violet disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="h-3.5 w-3.5" /> Add {noun}
      </button>
    </div>
  );
}

function UnionEditor({ field, value, onChange, depth }: { field: Extract<Field, { type: 'union' }>; value: Value; onChange: (v: Value) => void; depth: number }) {
  const obj = (value && typeof value === 'object' ? value : emptyValue(field)) as Obj;
  const current = String(obj[field.tag]);
  const variant = field.variants[current] ?? Object.values(field.variants)[0];

  const switchTo = (next: string) => {
    // Keep any copy that carries over (heading, text, photo…).
    const fresh = emptyValue({ type: 'union', label: '', tag: field.tag, variants: { [next]: field.variants[next] } }) as Obj;
    for (const key of Object.keys(fresh)) if (key !== field.tag && key in obj) fresh[key] = obj[key];
    onChange(fresh);
  };

  return (
    <div className="space-y-4">
      <div>
        <span className={labelClass}>{field.label} type</span>
        <select className={cn(inputClass, 'mt-1.5 max-w-sm')} value={current} onChange={(e) => switchTo(e.target.value)}>
          {Object.entries(field.variants).map(([key, v]) => (
            <option key={key} value={key}>
              {v.label}
            </option>
          ))}
        </select>
      </div>
      <ObjectEditor field={{ type: 'object', fields: variant.fields }} value={obj} onChange={(v) => onChange({ ...(v as Obj), [field.tag]: current })} depth={depth + 1} />
    </div>
  );
}
