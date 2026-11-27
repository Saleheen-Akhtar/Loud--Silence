import type { Metadata } from 'next';
import Navbar from '../../../components/Navbar';
import RibbitFooter from '../../../components/RibbitFooter';
import AdminConfirmClient from '../../../components/AdminConfirmClient';
import { verifySupportToken } from '../../../lib/supportToken';

export const metadata: Metadata = {
  title: 'Admin Payment Confirm',
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = 'force-dynamic';

export default async function AdminConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token = '' } = await searchParams;
  const verified = verifySupportToken(token);
  const requiresAdminPin = Boolean(process.env.ADMIN_SECRET?.trim());

  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 pb-16">
        {verified ? (
          <AdminConfirmClient
            token={token}
            donor={verified}
            requiresAdminPin={requiresAdminPin}
          />
        ) : (
          <div className="max-w-xl mx-auto px-6 py-24 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-red-500 block mb-3">
              Access Denied
            </span>
            <h1 className="font-oswald text-4xl font-bold uppercase mb-4">
              Invalid or Expired Token
            </h1>
            <p className="font-mono text-xs text-neutral-400 leading-relaxed">
              Open the confirmation link directly from the notification email sent to loudsilencebangalore@gmail.com.
            </p>
          </div>
        )}
      </main>
      <RibbitFooter />
    </div>
  );
}
