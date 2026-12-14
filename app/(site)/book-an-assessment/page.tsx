import type { Metadata } from 'next';
import { BookingPage } from '@/components/booking/BookingPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Book an Assessment',
  description: 'Book an initial consultation, a private eligibility call or an NHS ADHD eligibility call with Nurova Minds.',
};

export default async function Page() {
  return <BookingPage content={await getSingle('booking')} />;
}
