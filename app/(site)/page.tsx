import { redirect } from 'next/navigation';
import { HomeSections } from '@/components/home/HomeSections';
import { getSingle } from '@/lib/content/queries';

export default async function HomePage() {
  // Before launch the home page hands over to the coming-soon page. The switch
  // is in the dashboard: Site settings & coming-soon page → Coming-soon page.
  const [settings, home] = await Promise.all([getSingle('settings'), getSingle('home')]);
  if (settings.comingSoon.enabled) redirect('/coming-soon');
  return <HomeSections content={home} />;
}
