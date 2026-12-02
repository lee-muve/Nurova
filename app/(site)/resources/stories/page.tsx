import type { Metadata } from 'next';
import { StoriesPage } from '@/components/resources/StoriesPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Stories & Impact',
  description: 'Stories, guides and outcomes from people and families supported by Nurova Minds.',
};

export default async function Page() {
  return <StoriesPage content={await getSingle('stories')} />;
}
