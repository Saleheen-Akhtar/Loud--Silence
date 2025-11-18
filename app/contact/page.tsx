'use client';

import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useState, useEffect } from 'react';

// Compact Contact Form Component
const CompactContactForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');
        setSubmitSuccess(false);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, subject, message }),
            });

            const data = await response.json();

            if (data.success) {
                setSubmitMessage(data.message);
                setSubmitSuccess(true);

                // Reset form
                setName('');
                setEmail('');
                setSubject('');
                setMessage('');
            } else {
                setSubmitMessage(data.message || 'Something went wrong. Please try again.');
                setSubmitSuccess(false);
            }
        } catch (error) {
            setSubmitMessage('Network error. Please try again.');
            setSubmitSuccess(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-black border border-red-600/30 rounded-lg p-6 md:p-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact Information */}
                <div>
                    <h3 className="text-xl font-oswald font-bold text-white mb-4">CONTACT INFO</h3>
                    <p className="text-gray-400 text-sm mb-6">
                        Reach out for bookings, collaborations, or just to connect.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center">
                            <div className="bg-red-600/10 p-2 rounded-full mr-3">
                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <p className="text-gray-300 text-sm">hhaa.hehe.haha@gmail.com</p>
                        </div>

                        <div className="flex items-center">
                            <div className="bg-red-600/10 p-2 rounded-full mr-3">
                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <p className="text-gray-300 text-sm">Bangalore, India</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                disabled={isSubmitting}
                                className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:border-red-600 focus:outline-none transition-colors duration-300"
                                placeholder="Your Name"
                            />
                        </div>

                        <div>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={isSubmitting}
                                className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:border-red-600 focus:outline-none transition-colors duration-300"
                                placeholder="Your Email"
                            />
                        </div>

                        <div>
                            <input
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                required
                                disabled={isSubmitting}
                                className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:border-red-600 focus:outline-none transition-colors duration-300"
                                placeholder="Subject"
                            />
                        </div>

                        <div>
                            <textarea
                                rows={3}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                disabled={isSubmitting}
                                className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:border-red-600 focus:outline-none transition-colors duration-300 resize-none"
                                placeholder="Your Message"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-2 px-4 rounded-lg font-oswald text-sm font-medium text-white transition-all duration-300 ${isSubmitting
                                ? 'bg-red-600/50 cursor-not-allowed'
                                : 'bg-red-600 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/20'
                                }`}
                        >
                            {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                        </button>

                        {submitMessage && (
                            <div className={`p-2 rounded text-center text-xs ${submitSuccess
                                ? 'bg-green-600/20 text-green-400 border border-green-600/30'
                                : 'bg-red-600/20 text-red-400 border border-red-600/30'
                                }`}
                            >
                                {submitMessage}
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default function ContactPage() {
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
                <section id="contact" className="relative z-30 py-20 bg-black">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <h3 className="text-3xl md:text-4xl font-light tracking-tight mb-4 font-oswald">
                                <span className="text-white">CONTACT</span>{' '}
                                <span className="text-red-600">ME</span>
                            </h3>
                            <p className="text-lg text-gray-400 max-w-2xl mx-auto tracking-wide font-light">
                                Ready to collaborate or book a show?
                            </p>
                        </motion.div>
                        <CompactContactForm />
                    </div>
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