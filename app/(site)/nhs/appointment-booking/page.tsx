import type { Metadata } from 'next';
import { NhsFormPage } from '@/components/nhs/NhsFormPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'NHS appointment booking',
  description: 'Get help booking your NHS-funded Nurova appointment or arranging an adjustment.',
};

export default async function Page() {
  return <NhsFormPage form="nhs-booking" content={await getSingle('nhs-booking')} />;
}
