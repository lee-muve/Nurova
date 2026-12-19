import type { Metadata } from 'next';
import { NhsFormPage } from '@/components/nhs/NhsFormPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Local NHS referral pathways',
  description: 'Get help accessing your Nurova booking or arranging an adjustment through your local NHS referral pathway.',
};

export default async function Page() {
  return <NhsFormPage form="nhs-pathways" content={await getSingle('nhs-pathways')} />;
}
