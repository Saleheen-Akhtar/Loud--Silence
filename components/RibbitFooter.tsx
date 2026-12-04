'use client';

import { Instagram, Youtube, Music, CloudLightning, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function RibbitFooter() {
    return (
        <footer className="bg-black text-white pt-24 pb-12 px-4 md:px-8 border-t border-neutral-900">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">

                {/* Left: Contact Info */}
                <div className="space-y-12">
                    <div className="flex gap-6">
                         <SocialLink href="https://www.instagram.com/thereal_loudsilence/" icon={<Instagram size={24} />} />
                         <SocialLink href="https://www.youtube.com/@loudsilencebangalore" icon={<Youtube size={24} />} />
                         <SocialLink href="https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl?si=mtLufC8NRk6gr2vtBx0_Vw" icon={<Music size={24} />} />
                         <SocialLink href="https://on.soundcloud.com/bpyR8FtzB6Qa05LBDK" icon={<CloudLightning size={24} />} />
                    </div>

                    <div className="flex items-start gap-3 text-neutral-500 max-w-xs">
                        <MapPin size={24} className="shrink-0 mt-1" />
                        <p>Based in Bangalore, India.<br/>Available Worldwide.</p>
                    </div>
                </div>

                {/* Right: Big "In Studio" Badge equivalent */}
                <div className="flex flex-col justify-between items-start lg:items-end text-right">
                    <Link
                        href="/sponsor"
                        className="group block bg-neutral-900 border border-white/[0.06] hover:border-red-600/60 p-8 rounded-3xl w-full max-w-md text-center lg:text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                        <div className="flex items-center justify-center lg:justify-between gap-3 mb-4">
                            <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse inline-block" />
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 group-hover:text-red-500 transition-colors">
                                <span>Click to Sponsor</span>
                                <motion.span
                                    aria-hidden="true"
                                    animate={{ x: [0, 4, 0], y: [0, -2, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                                    className="inline-flex items-center text-red-500"
                                >
                                    <ArrowUpRight size={14} />
                                </motion.span>
                            </span>
                        </div>
                        <h4 className="text-2xl font-bold mb-2 text-white group-hover:text-red-500 transition-colors">
                            Current Status
                        </h4>
                        <p className="text-neutral-400">
                            In the lab. Booking {new Date().getFullYear()} stages. Looking for sponsors who back the vision.
                        </p>
                    </Link>

                    <div className="mt-12 flex flex-col items-start lg:items-end gap-2 text-neutral-600 text-sm">
                         <p>© {new Date().getFullYear()} Loud Silence.</p>
                         <div className="flex gap-4">
                            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                         </div>
                    </div>
                </div>
            </div>

            {/* Bottom Big Text */}
            <div className="w-full border-t border-white/10 pt-12 text-center">
                <h1 className="font-oswald text-[12vw] leading-none font-bold text-neutral-900 uppercase select-none pointer-events-none">
                    Loud Silence
                </h1>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon }: { href: string, icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
        >
            {icon}
        </a>
    );
}
