'use client';

import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PerformanceGrid from '../../components/PerformanceGrid';
import { useState, useEffect } from 'react';

export default function ShowsPage() {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 500);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden">
            <Navbar />
            <main className="pt-20">
                <section id="shows" className="relative z-30">
                    <PerformanceGrid />
                </section>
            </main>
            {showBackToTop && (
                <motion.button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg z-50"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Scroll to top"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                </motion.button>
            )}
            <Footer />
        </div>
    );
}