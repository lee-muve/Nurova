import type { Metadata } from 'next';
import { CareersPage } from '@/components/contact/CareersPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join Nurova Minds: meaningful work, a supportive culture and multidisciplinary collaboration in neurodevelopmental care.',
};

export default async function Page() {
  return <CareersPage content={await getSingle('careers')} />;
}
