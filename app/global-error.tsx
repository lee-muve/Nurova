'use client';

import { useEffect } from 'react';
import localFont from 'next/font/local';
import './globals.css';

/*
 * The last-resort page, shown if the whole site fails to load (even the menu
 * and footer). It replaces the root layout, so it brings its own document,
 * styles and brand font, and uses as little as possible so it always works.
 */
const grift = localFont({
  src: [
    { path: '../public/fonts/Grift-Regular.woff', weight: '400', style: 'normal' },
    { path: '../public/fonts/Grift-Bold.woff', weight: '700', style: 'normal' },
  ],
  variable: '--font-grift-local',
  display: 'swap',
  fallback: ['Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

export default function GlobalError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-GB" className={grift.variable}>
      <body className="flex min-h-screen flex-col items-center justify-center bg-white px-5 py-10 font-sans text-brand-purple">
        <title>Something went wrong | Nurova Minds</title>
        {/* eslint-disable-next-line @next/next/no-img-element -- plain image: nothing that could fail to load */}
        <img src="/graphics/logo/stacked.svg" alt="Nurova Minds" width={130} height={111} className="h-auto w-28" />
        <main className="relative mt-8 w-full max-w-3xl overflow-hidden rounded-[2rem] bg-brand-purple bg-[url(/graphics/backgrounds/gradient.png)] bg-cover bg-center px-7 py-12 text-white sm:px-12 sm:py-16">
          <p aria-hidden="true" className="pointer-events-none absolute -bottom-8 -right-2 select-none text-[10rem] font-bold leading-none text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.45)] sm:text-[14rem]">
            Oops
          </p>
          <div className="relative">
            <span className="inline-flex h-10 items-center rounded-full bg-brand-coral px-5 text-sm font-bold">Something went wrong</span>
            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">Sorry, the website didn’t load.</h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed sm:text-lg">Something went wrong on our side. Please try again in a moment. If it keeps happening, please call us on 0808 175 4091.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => retry()}
                className="inline-flex h-11 cursor-pointer items-center rounded-full bg-white px-5 text-[15px] font-bold text-brand-purple transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                Try again
              </button>
              {/* A full page load (not <Link>), in case the app itself is what failed. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className="inline-flex h-11 items-center rounded-full border-2 border-white px-5 text-[15px] font-bold text-white transition hover:bg-white/15">
                Go to the home page
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
