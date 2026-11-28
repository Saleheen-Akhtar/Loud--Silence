import type { Metadata } from 'next';
import Navbar from '../../../components/Navbar';
import RibbitFooter from '../../../components/RibbitFooter';
import AdminVaultClient from '../../../components/AdminVaultClient';

export const metadata: Metadata = {
  title: 'Admin Vault',
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = 'force-dynamic';

export default function AdminVaultPage() {
  const upiId = process.env.NEXT_PUBLIC_UPI_ID || 'loudsilencebangalore@oksbi';

  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <AdminVaultClient upiId={upiId} />
      </main>
      <RibbitFooter />
    </div>
  );
}
