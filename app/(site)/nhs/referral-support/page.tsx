import type { Metadata } from 'next';
import { NhsFormPage } from '@/components/nhs/NhsFormPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'NHS referral support',
  description: 'Ask about the progress of an NHS e-Referral Service referral to Nurova Minds, or get help with the next step.',
};

export default async function Page() {
  return <NhsFormPage form="nhs-referral" content={await getSingle('nhs-referral')} />;
}
