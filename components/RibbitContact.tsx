'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import ConstellationBackground from './ConstellationBackground';

export default function RibbitContact() {
    const [activeTab, setActiveTab] = useState<'booking' | 'contact' | 'demo'>('booking');

    return (
        <section className="relative py-24 md:py-32 bg-neutral-950 text-white px-4 md:px-8 overflow-hidden" id="contact">
            <ConstellationBackground />

            <div className="relative z-10 max-w-4xl mx-auto">

                {/* Header & Toggle */}
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-8">
                        Let&apos;s Make <span className="text-red-600">Noise</span>
                    </h2>

                    {/* Cosmic Marquee */}
                    <div className="w-full overflow-hidden mb-12 opacity-50">
                        <motion.div
                            className="flex whitespace-nowrap font-oswald text-lg tracking-[0.2em] uppercase text-neutral-500"
                            animate={{ x: [0, -1000] }}
                            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                        >
                            {Array(10).fill("Send Demos • Join The Frequency • Loud Silence • ").map((text, i) => (
                                <span key={i} className="mr-4">{text}</span>
                            ))}
                        </motion.div>
                    </div>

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


            </div>
        </section>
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
