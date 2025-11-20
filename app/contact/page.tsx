'use client';

import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ContactForm from '../../components/ContactForm';
import BackToTopButton from '../../components/BackToTopButton';
import RevealText from '../../components/RevealText';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-black text-white overflow-hidden flex flex-col">
            <Navbar />
            <main className="flex-grow pt-20">
                <section id="contact" className="relative z-30 py-16 md:py-24 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <RevealText
                                text="GET IN TOUCH"
                                className="text-4xl md:text-6xl font-bold tracking-tight mb-6 font-oswald bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-red-500"
                            />
                            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto tracking-wide font-light leading-relaxed">
                                Ready to collaborate, book a show, or just want to connect? 
                                <br className="hidden md:block" />
                                Drop me a message and let&apos;s create something extraordinary together.
                            </p>
                        </motion.div>
                        <ContactForm />
                    </div>
                </section>
            </main>
            <BackToTopButton />
            <Footer />
        </div>
    );
}