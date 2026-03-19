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
  },
  twitter: {
    title: 'Shows | LOUD SILENCE',
    description: 'Browse Loud Silence shows, gigs, and performance highlights.',
  },
};

export default function ShowsPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <section id="shows" className="relative z-30">
          <PerformanceGrid />
        </section>
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
