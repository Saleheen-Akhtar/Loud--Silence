import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import AboutSection from '../../components/AboutSection';
import BackToTopButton from '../../components/BackToTopButton';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Loud Silence, influences, and artistic direction.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    url: '/about',
    title: 'About | LOUD SILENCE',
    description: 'Discover the story, style, and background behind Loud Silence.',
  },
  twitter: {
    title: 'About | LOUD SILENCE',
    description: 'Discover the story, style, and background behind Loud Silence.',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <section id="about" className="relative z-30">
          <AboutSection />
        </section>
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
