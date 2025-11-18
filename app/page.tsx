'use client';

import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ArtistShowcase from '../components/ArtistShowcase';
import { useState, useEffect } from 'react';

export default function Home() {
  const stats = [
    { number: "8+", label: "Years Crafting Sound" },
    { number: "5", label: "Languages Mastered" },
    { number: "50+", label: "Live Performances" },
    { number: "2020", label: "Red Bull Finalist" }
  ];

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

      <div className="relative z-10">
        <Hero />
      </div>

      <div className="relative z-20 -mt-[100vh] h-screen">
        <ArtistShowcase />
      </div>

      <section className="relative z-30 py-32 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h3 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
              <span className="text-white">CREATING</span>{' '}
              <span className="text-red-600">IMPACT</span>
            </h3>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto tracking-wide font-light">
              From underground battles to national stages, shaping the sound of Indian hip-hop
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="text-4xl md:text-5xl font-light mb-4 text-red-600 tracking-tight group-hover:scale-110 transition-transform duration-500">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-400 tracking-widest uppercase font-light group-hover:text-white transition-colors duration-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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