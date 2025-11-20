'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaInstagram, FaSpotify, FaYoutube, FaSoundcloud } from 'react-icons/fa';

export default function ContactForm() {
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
            console.error('Contact form submission error:', error);
            setSubmitMessage('Network error. Please try again.');
            setSubmitSuccess(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    const socialLinks = [
        { icon: FaInstagram, url: 'https://instagram.com/loudsilence', label: 'Instagram', color: 'hover:text-pink-500' },
        { icon: FaSpotify, url: 'https://open.spotify.com/artist/26rZ2t2d3TOLm1kE4E4z6a', label: 'Spotify', color: 'hover:text-green-500' },
        { icon: FaYoutube, url: 'https://youtube.com/loudsilence', label: 'YouTube', color: 'hover:text-red-500' },
        { icon: FaSoundcloud, url: 'https://soundcloud.com/loudsilenceband', label: 'SoundCloud', color: 'hover:text-orange-500' },
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <motion.div
                className="relative bg-gradient-to-br from-black via-black to-red-950/20 border border-red-600/20 rounded-2xl p-8 md:p-12 shadow-2xl overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                {/* Decorative gradient orbs */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -z-10" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl -z-10" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-3xl md:text-4xl font-oswald font-bold text-white mb-3 tracking-wider">
                            LET&apos;S CONNECT
                        </h3>
                        <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-red-400 mb-6" />
                        
                        <p className="text-gray-300 text-base mb-8 leading-relaxed">
                            Whether it&apos;s for bookings, collaborations, or just to say hello—
                            I&apos;m always excited to connect with fellow music lovers and creators.
                        </p>

                        <div className="space-y-6 mb-10">
                            <motion.div
                                className="flex items-center group cursor-pointer"
                                whileHover={{ x: 8 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="bg-gradient-to-br from-red-600 to-red-700 p-3 rounded-xl mr-4 shadow-lg group-hover:shadow-red-600/50 transition-all duration-300">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Email</p>
                                    <p className="text-gray-200 text-sm md:text-base font-medium">hhaa.hehe.haha@gmail.com</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-center group cursor-pointer"
                                whileHover={{ x: 8 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="bg-gradient-to-br from-red-600 to-red-700 p-3 rounded-xl mr-4 shadow-lg group-hover:shadow-red-600/50 transition-all duration-300">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Location</p>
                                    <p className="text-gray-200 text-sm md:text-base font-medium">Bangalore, India</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Social Media Links */}
                        <div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-4 font-semibold">Follow Me</p>
                            <div className="flex gap-4">
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`bg-white/5 p-3 rounded-lg text-gray-400 ${social.color} transition-all duration-300 hover:bg-white/10 hover:scale-110 hover:shadow-lg`}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                                        viewport={{ once: true }}
                                        whileHover={{ y: -4 }}
                                    >
                                        <social.icon className="w-5 h-5" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-medium">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:border-red-600 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-medium">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:border-red-600 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-medium">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:border-red-600 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="Booking Inquiry"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-medium">
                                    Message
                                </label>
                                <textarea
                                    rows={5}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm focus:border-red-600 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="Tell me about your project or inquiry..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-4 px-6 rounded-xl font-oswald text-base font-bold text-white tracking-wider transition-all duration-300 shadow-lg relative overflow-hidden group ${
                                    isSubmitting
                                        ? 'bg-red-600/50 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 hover:shadow-2xl hover:shadow-red-600/30 hover:scale-[1.02]'
                                }`}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="relative z-10">
                                    {isSubmitting ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            </motion.button>

                            {submitMessage && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`p-4 rounded-xl text-center text-sm font-medium ${
                                        submitSuccess
                                            ? 'bg-green-600/20 text-green-400 border border-green-600/30'
                                            : 'bg-red-600/20 text-red-400 border border-red-600/30'
                                    }`}
                                >
                                    {submitMessage}
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}