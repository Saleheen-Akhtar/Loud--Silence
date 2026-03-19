import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import RibbitHero from '../components/RibbitHero';
import RibbitProjectShowcase from '../components/RibbitProjectShowcase';
import RibbitServices from '../components/RibbitServices';
import RibbitContact from '../components/RibbitContact';
import RibbitFooter from '../components/RibbitFooter';

export const metadata: Metadata = {
  title: 'Home',
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />
      <main>
        <RibbitHero />
        <RibbitProjectShowcase />
        <RibbitServices />
        <RibbitContact />
      </main>
      <RibbitFooter />
    </div>
  );
}
