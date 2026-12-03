'use client';

import { useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Placeholder } from '@tiptap/extensions';
import { Bold, Heading2, Italic, Link2, List, ListOrdered, Redo2, RemoveFormatting, Underline, Undo2, Unlink } from 'lucide-react';
import { plainToHtml } from '@/lib/content/rich-text';
import { cn } from '@/lib/utils';

/*
 * The rich text editor used for descriptions in the dashboard: a toolbar with
 * clearly labelled buttons over a box that looks like the text will. It keeps
 * formatting simple on purpose (bold, italic, underline, lists, links and, for
 * long text, headings) so pages stay consistent with the design. The server
 * cleans whatever is saved (lib/content/sanitize.ts).
 */

/** What the editor box looks like inside: readable spacing, lists and links. */
const CONTENT =
  'min-h-[7rem] px-3.5 py-3 text-[15px] leading-relaxed text-brand-ink outline-none ' +
  '[&>*+*]:mt-2.5 [&_a]:font-semibold [&_a]:text-brand-violet [&_a]:underline [&_strong]:font-bold [&_em]:italic ' +
  '[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_li>p]:m-0 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:font-bold ' +
  '[&_p.is-editor-empty:first-child]:before:pointer-events-none [&_p.is-editor-empty:first-child]:before:float-left [&_p.is-editor-empty:first-child]:before:h-0 [&_p.is-editor-empty:first-child]:before:text-neutral-400 [&_p.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]';

function ToolButton({ label, active, disabled, onClick, children }: { label: string; active?: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // Keep the selection in the text while pressing toolbar buttons.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        'inline-flex h-8 min-w-8 cursor-pointer items-center justify-center gap-1 rounded-md px-1.5 text-neutral-600 transition hover:bg-neutral-100 hover:text-brand-ink disabled:cursor-not-allowed disabled:opacity-30',
        active && 'bg-brand-violet/12 text-brand-violet hover:bg-brand-violet/15 hover:text-brand-violet'
      )}
    >
      {children}
    </button>
  );
}

/** The "Add link" box under the toolbar: paste or type an address, or a page on this site such as /contact. */
function LinkForm({ editor, onClose }: { editor: Editor; onClose: () => void }) {
  const current = String(editor.getAttributes('link').href ?? '');
  const [href, setHref] = useState(current);
  const [newTab, setNewTab] = useState(editor.getAttributes('link').target === '_blank');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus(), []);

  const apply = () => {
    let url = href.trim();
    if (!url) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return onClose();
    }
    // "www.example.com" → "https://www.example.com"; emails and phone numbers get their prefixes.
    if (/^[^\s@/]+@[^\s@]+\.[^\s@]+$/.test(url)) url = `mailto:${url}`;
    else if (/^\+?[\d\s()-]{7,}$/.test(url)) url = `tel:${url.replace(/[\s()-]/g, '')}`;
    else if (!/^(https?:|mailto:|tel:|\/|#)/i.test(url)) url = `https://${url}`;
    const chain = editor.chain().focus().extendMarkRange('link');
    if (editor.state.selection.empty && !editor.isActive('link')) {
      // Nothing selected: insert the address itself as the link text.
      chain.insertContent({ type: 'text', text: href.trim(), marks: [{ type: 'link', attrs: { href: url, target: newTab ? '_blank' : null } }] }).run();
    } else {
      chain.setLink({ href: url, target: newTab ? '_blank' : null }).run();
    }
    onClose();
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-2.5 py-2">
      <label className="flex min-w-0 flex-1 items-center gap-2 text-xs font-semibold text-brand-ink">
        Link to
        <input
          ref={input}
          value={href}
          onChange={(e) => setHref(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              apply();
            }
            if (e.key === 'Escape') onClose();
          }}
          placeholder="/contact, www.example.com or an email address"
          className="h-8 min-w-0 flex-1 rounded-md border border-neutral-300 bg-white px-2 text-sm font-normal focus:border-brand-violet focus:outline-none"
        />
      </label>
      <label className="flex items-center gap-1.5 text-xs text-neutral-600">
        <input type="checkbox" className="accent-brand-violet" checked={newTab} onChange={(e) => setNewTab(e.target.checked)} />
        Open in a new tab
      </label>
      <button type="button" onClick={apply} className="h-8 cursor-pointer rounded-md bg-brand-violet px-3 text-xs font-bold text-white hover:brightness-95">
        {current ? 'Update link' : 'Add link'}
      </button>
      <button type="button" onClick={onClose} className="h-8 cursor-pointer rounded-md px-2 text-xs font-semibold text-neutral-500 hover:text-brand-ink">
        Cancel
      </button>
    </div>
  );
}

/**
 * `value` may be HTML from this editor or older plain text, which is shown as
 * paragraphs and only turned into HTML once it's edited. `long` adds headings
 * and a taller box, for articles and policies.
 */
export function RichTextEditor({ value, onChange, long = false, placeholder, labelledBy }: { value: string; onChange: (html: string) => void; long?: boolean; placeholder?: string; labelledBy?: string }) {
  const [linking, setLinking] = useState(false);
  // What the editor last sent, so outside changes (Undo, Reset) can be told apart from typing.
  const lastSent = useRef(value);

  const editor = useEditor({
    immediatelyRender: false,
    // Re-render on every change so the toolbar always shows the formatting where the cursor is.
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: long ? { levels: [2, 3] } : false,
        blockquote: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        link: { openOnClick: false, autolink: true, defaultProtocol: 'https', HTMLAttributes: { rel: null, target: null } },
      }),
      Placeholder.configure({ placeholder: placeholder ?? 'Start typing…' }),
    ],
    content: plainToHtml(value),
    editorProps: {
      attributes: {
        class: cn(CONTENT, long && 'min-h-[16rem]'),
        ...(labelledBy ? { 'aria-labelledby': labelledBy } : {}),
        'aria-multiline': 'true',
        role: 'textbox',
      },
    },
    onUpdate: ({ editor: e }) => {
      const html = e.isEmpty ? '' : e.getHTML();
      lastSent.current = html;
      onChange(html);
    },
  });

  // Show changes made outside the editor (Undo, Reset to original…).
  useEffect(() => {
    if (!editor || value === lastSent.current) return;
    lastSent.current = value;
    editor.commands.setContent(plainToHtml(value), { emitUpdate: false });
  }, [editor, value]);

  const state = editor
    ? {
        bold: editor.isActive('bold'),
        italic: editor.isActive('italic'),
        underline: editor.isActive('underline'),
        bullet: editor.isActive('bulletList'),
        ordered: editor.isActive('orderedList'),
        heading: editor.isActive('heading', { level: 2 }),
        link: editor.isActive('link'),
        canUndo: editor.can().undo(),
        canRedo: editor.can().redo(),
      }
    : null;

  return (
    <div className="overflow-hidden rounded-lg border border-neutral-300 bg-white shadow-xs transition focus-within:border-brand-violet focus-within:ring-2 focus-within:ring-brand-violet/20">
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-0.5 border-b border-neutral-200 bg-neutral-50/80 px-1.5 py-1">
        {editor && state ? (
          <>
            <ToolButton label="Bold (Ctrl+B)" active={state.bold} onClick={() => editor.chain().focus().toggleBold().run()}>
              <Bold className="h-4 w-4" />
            </ToolButton>
            <ToolButton label="Italic (Ctrl+I)" active={state.italic} onClick={() => editor.chain().focus().toggleItalic().run()}>
              <Italic className="h-4 w-4" />
            </ToolButton>
            <ToolButton label="Underline (Ctrl+U)" active={state.underline} onClick={() => editor.chain().focus().toggleUnderline().run()}>
              <Underline className="h-4 w-4" />
            </ToolButton>
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-neutral-200" />
            {long && (
              <ToolButton label="Section heading" active={state.heading} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
                <Heading2 className="h-4 w-4" />
                <span className="text-xs font-semibold">Heading</span>
              </ToolButton>
            )}
            <ToolButton label="Bullet list" active={state.bullet} onClick={() => editor.chain().focus().toggleBulletList().run()}>
              <List className="h-4 w-4" />
            </ToolButton>
            <ToolButton label="Numbered list" active={state.ordered} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
              <ListOrdered className="h-4 w-4" />
            </ToolButton>
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-neutral-200" />
            <ToolButton label={state.link ? 'Edit link' : 'Add a link'} active={state.link || linking} onClick={() => setLinking((v) => !v)}>
              <Link2 className="h-4 w-4" />
              <span className="text-xs font-semibold">Link</span>
            </ToolButton>
            {state.link && (
              <ToolButton label="Remove link" onClick={() => editor.chain().focus().extendMarkRange('link').unsetLink().run()}>
                <Unlink className="h-4 w-4" />
              </ToolButton>
            )}
            <ToolButton label="Clear formatting" onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}>
              <RemoveFormatting className="h-4 w-4" />
            </ToolButton>
            <span className="ml-auto flex items-center">
              <ToolButton label="Undo (Ctrl+Z)" disabled={!state.canUndo} onClick={() => editor.chain().focus().undo().run()}>
                <Undo2 className="h-4 w-4" />
              </ToolButton>
              <ToolButton label="Redo (Ctrl+Y)" disabled={!state.canRedo} onClick={() => editor.chain().focus().redo().run()}>
                <Redo2 className="h-4 w-4" />
              </ToolButton>
            </span>
          </>
        ) : (
          <span className="h-8" />
        )}
      </div>
      {editor && linking && <LinkForm editor={editor} onClose={() => setLinking(false)} />}
      {editor ? (
        <EditorContent editor={editor} />
      ) : (
        // Before the editor loads: the text as it will look, so nothing jumps.
        <div className={cn(CONTENT, long && 'min-h-[16rem]', 'whitespace-pre-line text-neutral-500')}>{value.replace(/<[^>]+>/g, ' ')}</div>
      )}
      <p className="border-t border-neutral-100 bg-neutral-50/60 px-3 py-1.5 text-[11px] text-neutral-500">
        Press <kbd className="font-sans font-semibold">Enter</kbd> for a new paragraph, <kbd className="font-sans font-semibold">Shift + Enter</kbd> for a new line.
      </p>
    </div>
  );
}
