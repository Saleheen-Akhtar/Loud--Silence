import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import RibbitContact from '../../components/RibbitContact';
import BackToTopButton from '../../components/BackToTopButton';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Loud Silence for bookings, collaborations, and music submissions.',
  alternates: {
    canonical: '/contact',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: '/contact',
    title: 'Contact | LOUD SILENCE',
    description: 'Reach out to Loud Silence for bookings, collaborations, and inquiries.',
    images: ['/Loud_silence.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | LOUD SILENCE',
    description: 'Reach out to Loud Silence for bookings, collaborations, and inquiries.',
    images: ['/Loud_silence.jpg'],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <RibbitContact />
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
