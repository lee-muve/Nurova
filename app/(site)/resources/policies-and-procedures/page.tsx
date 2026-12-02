import type { Metadata } from 'next';
import { PoliciesPage } from '@/components/resources/PoliciesPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Policies & Procedures',
  description: 'Nurova Minds policies on privacy and confidentiality, private bookings and payments, support, safety and feedback, and using our website.',
};

export default async function Page() {
  return <PoliciesPage content={await getSingle('policies')} />;
}
