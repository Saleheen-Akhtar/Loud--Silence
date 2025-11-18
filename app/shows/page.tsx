'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PerformanceGrid from '../../components/PerformanceGrid';
import BackToTopButton from '../../components/BackToTopButton';

export default function ShowsPage() {
    return (
        <div className="min-h-screen bg-black text-white overflow-hidden">
            <Navbar />
            <main className="pt-20">
                <section id="shows" className="relative z-30">
                    <PerformanceGrid />
                </section>
            </main>
            <BackToTopButton />
            <Footer />
        </div>
    );
}