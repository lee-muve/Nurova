import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { HomeSections } from '@/components/home/HomeSections';
import { getSingle } from '@/lib/content/queries';

// Preview of the home page while the coming-soon page is switched on (the home
// page then sends visitors to /coming-soon). After launch this goes to `/`.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: '/' },
};

export default async function HomePreviewPage() {
  const [settings, home] = await Promise.all([getSingle('settings'), getSingle('home')]);
  if (!settings.comingSoon.enabled) redirect('/');
  return <HomeSections content={home} />;
}
