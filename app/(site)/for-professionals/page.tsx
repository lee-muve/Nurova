import type { Metadata } from 'next';
import { ProfessionalsOverview } from '@/components/professionals/ProfessionalsOverview';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'For Professionals',
  description: 'ADHD, autism and combined assessment pathways for NHS trusts, ICBs, GPs, schools, employers and local authorities.',
};

export default async function Page() {
  return <ProfessionalsOverview content={await getSingle('professionals')} />;
}
