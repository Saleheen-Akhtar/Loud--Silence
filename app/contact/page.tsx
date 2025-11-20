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
                <section id="contact" className="relative z-30 py-20 bg-black">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <RevealText
                                text="CONTACT ME"
                                className="text-3xl md:text-4xl font-light tracking-tight mb-4 font-oswald"
                            />
                            <p className="text-lg text-gray-400 max-w-2xl mx-auto tracking-wide font-light">
                                Ready to collaborate or book a show?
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