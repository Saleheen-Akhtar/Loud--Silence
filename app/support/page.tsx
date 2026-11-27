import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import AlbumSupportSection from '../../components/AlbumSupportSection';
import BackToTopButton from '../../components/BackToTopButton';

export const metadata: Metadata = {
  title: 'Fund The Album',
  description:
    'Back the upcoming Loud Silence album directly via dynamic UPI QR and unlock mystery vault rewards.',
  alternates: {
    canonical: '/support',
  },
  openGraph: {
    url: '/support',
    title: 'Fund The Album | LOUD SILENCE',
    description:
      'Support Loud Silence directly via UPI and unlock surprise studio prototypes, guestlist passes, or album credits.',
    images: ['/Loud_silence.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fund The Album | LOUD SILENCE',
    description:
      'Support Loud Silence directly via UPI and unlock surprise studio prototypes, guestlist passes, or album credits.',
    images: ['/Loud_silence.jpg'],
  },
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <div className="relative z-30">
          <AlbumSupportSection />
        </div>
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
