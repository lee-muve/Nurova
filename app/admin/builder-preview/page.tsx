import type { Metadata } from 'next';
import { requireAccess } from '@/lib/auth/dal';
import { getSiteChrome } from '@/lib/content/chrome';
import { AppShell } from '@/components/common/AppShell';
import { BuilderPreview } from '@/components/builder/BuilderPreview';

export const metadata: Metadata = { title: 'Page preview' };

/** What the page builder shows in its preview frame: the site's menu and footer around the page being built. */
export default async function BuilderPreviewPage() {
  await requireAccess('content');
  const chrome = await getSiteChrome();
  return (
    <div className="bg-white">
      <AppShell chrome={chrome}>
        <BuilderPreview />
      </AppShell>
    </div>
  );
}
