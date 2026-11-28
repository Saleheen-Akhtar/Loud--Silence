import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import RibbitFooter from '../../../components/RibbitFooter';
import AdminConfirmClient from '../../../components/AdminConfirmClient';
import ConstellationBackground from '../../../components/ConstellationBackground';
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
      <main className="flex-grow pt-20">
        {verified ? (
          <AdminConfirmClient
            token={token}
            donor={verified}
            requiresAdminPin={requiresAdminPin}
          />
        ) : (
          <section className="relative py-28 bg-black text-white px-4 md:px-8 overflow-hidden">
            <ConstellationBackground />
            <div className="relative z-10 max-w-xl mx-auto bg-neutral-900/50 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-500 block mb-3">
                Access Denied
              </span>
              <h1 className="font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-tight mb-4">
                Invalid or Expired <span className="text-red-600">Token</span>
              </h1>
              <p className="text-sm text-neutral-400 leading-relaxed mb-8">
                Open the confirmation button directly from the email sent to{' '}
                <span className="text-white font-mono">loudsilencebangalore@gmail.com</span>, or open the Admin Vault below to paste a link or dispatch manually.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/admin/vault"
                  className="px-6 py-3 rounded-full bg-red-600 hover:bg-white text-white hover:text-black font-oswald uppercase tracking-wider font-bold text-sm transition-colors"
                >
                  Open Studio Vault
                </Link>
                <Link
                  href="/support"
                  className="px-6 py-3 rounded-full border border-white/15 hover:border-white text-neutral-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  Back to /support
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>
      <RibbitFooter />
    </div>
  );
}
