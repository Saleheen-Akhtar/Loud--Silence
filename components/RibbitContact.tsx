'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Instagram, Youtube, Music, CloudLightning, ChevronDown, ChevronUp, MapPin } from 'lucide-react';

export default function RibbitContact() {
    const [activeTab, setActiveTab] = useState<'booking' | 'contact' | 'demo'>('booking');

    return (
        <section className="py-24 md:py-32 bg-neutral-950 text-white px-4 md:px-8" id="contact">
            <div className="max-w-4xl mx-auto">

                {/* Header & Toggle */}
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-8">
                        Let&apos;s Make <span className="text-red-600">Noise</span>
                    </h2>

                    <div className="inline-flex flex-wrap justify-center gap-2 bg-neutral-900 p-2 rounded-3xl md:rounded-full">
                        <button
                            onClick={() => setActiveTab('booking')}
                            className={`px-6 md:px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
                                activeTab === 'booking' ? 'bg-red-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            Bookings
                        </button>
                        <button
                            onClick={() => setActiveTab('contact')}
                            className={`px-6 md:px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
                                activeTab === 'contact' ? 'bg-red-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            Say Hello
                        </button>
                        <button
                            onClick={() => setActiveTab('demo')}
                            className={`px-6 md:px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
                                activeTab === 'demo' ? 'bg-red-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            Send Demos
                        </button>
                    </div>
                </div>

                {/* Forms */}
                <div className="bg-neutral-900/50 p-8 md:p-12 rounded-3xl border border-white/5">
                    <AnimatePresence mode="wait">
                        {activeTab === 'booking' ? (
                            <motion.form
                                key="booking"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-8"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Your Name" placeholder="What do we call you?" />
                                    <InputGroup label="Email Address" placeholder="Where can we reach you?" type="email" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Company / Organization" placeholder="Who are you representing?" />
                                    <SelectGroup label="Event Type" options={["Concert / Festival", "Private Event", "Club Show", "Corporate", "Other"]} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Event Date" placeholder="When is it happening?" type="date" />
                                    <SelectGroup label="Budget Range" options={["₹10k - ₹50k", "₹50k - ₹1L", "₹1L - ₹2L", "₹2L+", "Undisclosed"]} />
                                </div>
                                <InputGroup label="Event Details" placeholder="Tell us more about the vibe, venue, and expectations..." textarea />

                                <div className="pt-4">
                                    <button type="submit" className="w-full bg-white text-black font-oswald uppercase text-xl py-4 rounded-xl hover:bg-red-600 hover:text-white transition-colors duration-300 font-bold tracking-wider">
                                        Send Booking Request
                                    </button>
                                </div>
                            </motion.form>
                        ) : activeTab === 'contact' ? (
                            <motion.form
                                key="contact"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-8"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Your Name" placeholder="What do we call you?" />
                                    <InputGroup label="Email Address" placeholder="Where can we reach you?" type="email" />
                                </div>
                                <InputGroup label="Subject" placeholder="What's this about?" />
                                <InputGroup label="Message" placeholder="Write your message here..." textarea />

                                <div className="pt-4">
                                    <button type="submit" className="w-full bg-white text-black font-oswald uppercase text-xl py-4 rounded-xl hover:bg-red-600 hover:text-white transition-colors duration-300 font-bold tracking-wider">
                                        Send Message
                                    </button>
                                </div>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="demo"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-8"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Artist / Producer Name" placeholder="What do you go by?" />
                                    <InputGroup label="Email Address" placeholder="Where can we reach you?" type="email" />
                                </div>
                                <InputGroup label="Link to Work" placeholder="SoundCloud, Google Drive, or Dropbox link..." />
                                <InputGroup label="Description" placeholder="Tell us about the vibe / what you're looking for..." textarea />

                                <div className="pt-4">
                                    <button type="submit" className="w-full bg-white text-black font-oswald uppercase text-xl py-4 rounded-xl hover:bg-red-600 hover:text-white transition-colors duration-300 font-bold tracking-wider">
                                        Submit Demo
                                    </button>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>

                {/* Social Connect Grid */}
                <div className="mt-24">
                    <h3 className="text-center font-oswald text-3xl uppercase mb-12 tracking-wide">Connect Elsewhere</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <SocialButton icon={<Instagram size={32} />} label="Instagram" href="https://instagram.com/loudsilence" delay={0} />
                        <SocialButton icon={<Youtube size={32} />} label="YouTube" href="https://youtube.com/loudsilence" delay={0.1} />
                        <SocialButton icon={<Music size={32} />} label="Spotify" href="https://open.spotify.com" delay={0.2} />
                        <SocialButton icon={<CloudLightning size={32} />} label="SoundCloud" href="https://soundcloud.com" delay={0.3} />
                    </div>
                </div>

                {/* FAQ & Location */}
                <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* FAQ */}
                    <div>
                        <h3 className="font-oswald text-3xl uppercase mb-8">Common Questions</h3>
                        <div className="space-y-4">
                            <FAQItem
                                question="Are you open for features?"
                                answer="Yes, but selective. Submit a demo via the form above or email management directly. We listen to everything."
                            />
                            <FAQItem
                                question="How do I book for a festival?"
                                answer="Use the 'Bookings' tab above. Please include date, venue capacity, and budget range for a faster response."
                            />
                            <FAQItem
                                question="Do you offer production workshops?"
                                answer="Occasional workshops are held in Bangalore. Join the newsletter or follow on Instagram for announcements."
                            />
                        </div>
                    </div>

                    {/* Location Card */}
                    <div className="relative h-full min-h-[300px] rounded-3xl overflow-hidden border border-white/10 group">
                        {/* Map visual (iframe with filters for dark mode) */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.886539092!2d77.4908551!3d12.9539599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(100%) contrast(1.2) opacity(0.6)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 transition-all duration-700 group-hover:opacity-80 group-hover:scale-110"
                        ></iframe>

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

                        <div className="absolute bottom-0 left-0 p-8">
                            <div className="flex items-center gap-2 text-red-600 mb-2">
                                <MapPin size={24} />
                                <span className="font-mono uppercase tracking-widest text-sm">Base of Operations</span>
                            </div>
                            <h4 className="font-oswald text-4xl font-bold uppercase">Bangalore, IN</h4>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-white/5 bg-neutral-900/20 rounded-xl overflow-hidden transition-all duration-300">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors"
            >
                <span className="font-oswald text-xl uppercase tracking-wide">{question}</span>
                {isOpen ? <ChevronUp className="text-red-600" /> : <ChevronDown className="text-neutral-500" />}
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 text-neutral-400 leading-relaxed">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function SocialButton({ icon, label, href, delay }: { icon: React.ReactNode, label: string, href: string, delay: number }) {
    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className="flex flex-col items-center justify-center gap-4 py-12 bg-neutral-900/30 border border-white/5 rounded-2xl hover:bg-red-600 hover:border-red-600 transition-all duration-300 group"
        >
            <div className="text-neutral-400 group-hover:text-white transition-colors">
                {icon}
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-neutral-500 group-hover:text-white transition-colors">
                {label}
            </span>
        </motion.a>
    );
}

function InputGroup({ label, placeholder, type = "text", textarea = false }: { label: string, placeholder: string, type?: string, textarea?: boolean }) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-mono text-neutral-400 uppercase tracking-wider">{label}</label>
            {textarea ? (
                <textarea
                    rows={4}
                    placeholder={placeholder}
                    className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors placeholder:text-neutral-700 resize-none"
                />
            ) : (
                <input
                    type={type}
                    placeholder={placeholder}
                    className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors placeholder:text-neutral-700"
                />
            )}
        </div>
    );
}

function SelectGroup({ label, options }: { label: string, options: string[] }) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-mono text-neutral-400 uppercase tracking-wider">{label}</label>
            <div className="relative">
                <select className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors appearance-none cursor-pointer">
                    <option value="" disabled selected>Select an option</option>
                    {options.map(opt => (
                        <option key={opt} value={opt} className="bg-neutral-900 text-white">{opt}</option>
                    ))}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500">
                    ▼
                </div>
            </div>
        </div>
    );
}
