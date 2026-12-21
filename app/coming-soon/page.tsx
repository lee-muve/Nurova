import { redirect } from 'next/navigation';
import { ComingSoon } from '@/components/coming-soon/ComingSoon';
import { getSingle } from '@/lib/content/queries';

export default async function ComingSoonPage() {
  const settings = await getSingle('settings');
  // Once the site is launched (switched off in the dashboard), old links land on the home page.
  if (!settings.comingSoon.enabled) redirect('/');
  return <ComingSoon settings={settings} />;
}
