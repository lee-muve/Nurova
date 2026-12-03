import { AdminErrorPanel } from '@/components/admin/AdminErrorPanel';

/** A dashboard address that doesn't exist (e.g. a deleted page or an old link). */
export default function AdminNotFound() {
  return <AdminErrorPanel code="404" title="We can’t find that page in the dashboard." body="It may have been deleted, or the link may be out of date. Head back to the dashboard to find what you need." />;
}
