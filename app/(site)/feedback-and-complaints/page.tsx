import type { Metadata } from 'next';
import { FeedbackPage } from '@/components/contact/FeedbackPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Feedback & Complaints',
  description: 'Share feedback, a compliment or a complaint about your experience with Nurova Minds.',
};

export default async function Page() {
  return <FeedbackPage content={await getSingle('feedback')} />;
}
