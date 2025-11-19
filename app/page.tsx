'use client';

'use client';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ArtistShowcase from '../components/ArtistShowcase';
import BackToTopButton from '../components/BackToTopButton';
import NarrativeStats from '../components/NarrativeStats';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />

      <div className="relative z-10">
        <Hero />
      </div>

      <div className="relative z-20 -mt-[100vh] h-screen">
        <ArtistShowcase />
      </div>

      <NarrativeStats />

      <BackToTopButton />

      <Footer />
    </div>
  );
}
