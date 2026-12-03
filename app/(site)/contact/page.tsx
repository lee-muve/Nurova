import type { Metadata } from 'next';
import { ContactPage } from '@/components/contact/ContactPage';
import { getSingle } from '@/lib/content/queries';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Nurova Minds about ADHD and autism assessments, booking, referrals, careers or partnerships.',
};

export default async function Page() {
  const [content, settings] = await Promise.all([getSingle('contact'), getSingle('settings')]);
  return <ContactPage content={content} settings={settings} />;
}
