'use client';

import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import PerformanceGrid from '../../components/PerformanceGrid';
import BackToTopButton from '../../components/BackToTopButton';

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