'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import MusicSection from '../../components/MusicSection';
import BackToTopButton from '../../components/BackToTopButton';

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
            <Footer />
        </div>
    );
}