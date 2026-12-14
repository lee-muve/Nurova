import type { Metadata } from 'next';
import { ResourcesPage } from '@/components/resources/ResourcesPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Trusted resources on ADHD and autism for adults, parents and carers, schools, employers and professionals.',
};

export default async function Page() {
  return <ResourcesPage content={await getSingle('resources')} />;
}
