'use client';

import Navbar from '../../components/Navbar';
import RibbitFooter from '../../components/RibbitFooter';
import RibbitContact from '../../components/RibbitContact';
import BackToTopButton from '../../components/BackToTopButton';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-black text-white overflow-hidden flex flex-col">
            <Navbar />
            <main className="flex-grow pt-20">
                <RibbitContact />
            </main>
            <BackToTopButton />
            <RibbitFooter />
        </div>
    );
}