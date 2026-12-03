'use client';

import Link from 'next/link';
import { LayoutDashboard, RotateCw } from 'lucide-react';

/** “Not found” and “something went wrong” inside the dashboard, keeping its sidebar. */
export function AdminErrorPanel({ code, title, body, onRetry }: { code: string; title: string; body: string; onRetry?: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-brand-purple bg-[url(/graphics/backgrounds/gradient.png)] bg-cover bg-center px-6 py-12 text-white shadow-sm sm:px-10 sm:py-14">
      <p aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-2 select-none text-[8rem] font-bold leading-none text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.45)] sm:text-[11rem]">
        {code}
      </p>
      <div className="relative max-w-lg">
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-white/90 sm:text-base">{body}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {onRetry && (
            <button type="button" onClick={onRetry} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-brand-purple hover:brightness-95">
              <RotateCw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          )}
          <Link
            href="/admin"
            className={onRetry ? 'inline-flex items-center gap-2 rounded-full border-2 border-white px-5 py-2 text-sm font-bold hover:bg-white/15' : 'inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-brand-purple hover:brightness-95'}
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Back to the dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
