'use client';

import { motion } from 'framer-motion';
import ConstellationBackground from './ConstellationBackground';

export default function RibbitContact() {
    return (
        <section className="relative py-24 md:py-32 bg-neutral-950 text-white px-4 md:px-8 overflow-hidden" id="contact">
            <ConstellationBackground />

            <div className="relative z-10 max-w-4xl mx-auto">

                {/* Header */}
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
                </div>

                {/* Demo Submission Form */}
                <div className="bg-neutral-900/50 p-8 md:p-12 rounded-3xl border border-white/5">
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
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

