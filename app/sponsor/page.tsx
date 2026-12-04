import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import SponsorFlow from '../../components/SponsorFlow';
import BackToTopButton from '../../components/BackToTopButton';

export const metadata: Metadata = {
  title: 'Sponsor',
  description: 'Partner with Loud Silence—back 2026 live stages, visuals, and the independent wave.',
  alternates: {
    canonical: '/sponsor',
  },
};

export default function SponsorPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <SponsorFlow />
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
