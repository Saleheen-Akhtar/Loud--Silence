import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import PerformanceGrid from '../../components/PerformanceGrid';
import BackToTopButton from '../../components/BackToTopButton';

export const metadata: Metadata = {
  title: 'Shows',
  description: 'Upcoming and featured Loud Silence performances and appearances.',
  alternates: {
    canonical: '/shows',
  },
  openGraph: {
    url: '/shows',
    title: 'Shows | LOUD SILENCE',
    description: 'Browse Loud Silence shows, gigs, and performance highlights.',
    images: ['/Loud_silence.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shows | LOUD SILENCE',
    description: 'Browse Loud Silence shows, gigs, and performance highlights.',
    images: ['/Loud_silence.jpg'],
  },
};

export default function ShowsPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <div className="relative z-30">
          <PerformanceGrid />
        </div>
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
