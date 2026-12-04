import type { Metadata } from 'next';
import AdminDashboardClient from '../../components/AdminDashboardClient';

export const metadata: Metadata = {
  title: '080 Studio — Loud Silence Command',
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = 'force-dynamic';

export default function AdminDashboardPage() {
  const sheetConnected = Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL);

  return (
    <div className="min-h-screen bg-neutral-950 text-white overflow-x-clip selection:bg-red-600 selection:text-white">
      <AdminDashboardClient sheetConnected={sheetConnected} />
    </div>
  );
}
