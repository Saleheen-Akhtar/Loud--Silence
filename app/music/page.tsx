import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import MusicSection from '../../components/MusicSection';
import BackToTopButton from '../../components/BackToTopButton';

export const metadata: Metadata = {
  title: 'Music',
  description: 'Listen to Loud Silence releases, featured tracks, and streaming links.',
  alternates: {
    canonical: '/music',
  },
  openGraph: {
    url: '/music',
    title: 'Music | LOUD SILENCE',
    description: 'Explore Loud Silence music catalog, featured tracks, and embedded players.',
  },
  twitter: {
    title: 'Music | LOUD SILENCE',
    description: 'Explore Loud Silence music catalog, featured tracks, and embedded players.',
  },
};

export default function MusicPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <section id="music" className="relative z-30">
          <MusicSection />
        </section>
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
