import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ErrorPage } from '@/components/common/ErrorPage';
import { container } from '@/components/home/homeStyles';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: 'Page not found' };

/** Addresses outside the main site (e.g. a mistyped dashboard address): the logo, then the same page as the site's. */
export default function RootNotFound() {
  return (
    <div className="w-full">
      <header className={cn(container, 'pt-6 xl:u-pt-50')}>
        <Link href="/" aria-label="Nurova Minds home" className="inline-block">
          <Image src="/graphics/logo/stacked.svg" alt="Nurova Minds" width={504} height={429} priority className="h-auto w-24 xl:u-w-130" />
        </Link>
      </header>
      <ErrorPage
        label="Page not found"
        code="404"
        title="Sorry, we can’t find that page."
        body="The page may have moved, or the address may have a typo. Try one of the links below, or get in touch and we’ll point you in the right direction."
      />
    </div>
  );
}
