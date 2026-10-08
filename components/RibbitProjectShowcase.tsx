'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function RibbitProjectShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
    const releasesLink = '/music';

    return (
        <section ref={containerRef} className="py-24 md:py-32 bg-black text-white px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="flex justify-between items-end mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div>
                        <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-2">
                            Latest <span className="text-red-600">Heat</span>
                        </h2>
                        <p className="text-neutral-400 text-lg">Featured Track / Music Video</p>
                    </div>
                    <div className="hidden md:block">
                        <span className="text-sm font-mono text-red-600 border border-red-600/30 px-3 py-1 rounded-full">
                            NOW STREAMING
                        </span>
                    </div>
                </motion.div>

                <Link
                    href={releasesLink}
                    className="block rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                    >
                    <motion.div
                        style={{ scale, opacity }}
                        className="relative aspect-video w-full rounded-2xl overflow-hidden bg-neutral-900 group"
                    >
                        {/* Image Placeholder for Video */}
                        <Image
                            src="/silence.webp"
                            alt="Cover visual for Nadaan by Loud Silence"
                            fill
                            sizes="(max-width: 1280px) 100vw, 1280px"
                            className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />

                        {/* Overlay Content */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

                        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 flex justify-between items-end">
                            <div>
                                <h3 className="font-oswald text-3xl md:text-5xl font-bold uppercase mb-2">
                                    Nadaan <span className="text-red-600">{'//'} Latest Heat</span>
                                </h3>
                                <p className="text-neutral-300 max-w-xl">
                                    Haunting melodic pockets and raw confessional Hindi/Urdu bars (Prod. by Kyzer) — plus the new 2026 single &ldquo;Show me to the world&rdquo;.
                                </p>
                            </div>

                            <motion.div
                                className="bg-white text-black rounded-full p-4 md:p-6"
                                whileHover={{ rotate: 45, scale: 1.1 }}
                                aria-hidden="true"
                            >
                                <ArrowUpRight size={32} />
                            </motion.div>
                        </div>
                    </motion.div>
                </Link>

                <div className="mt-12 flex justify-center md:justify-end">
                    <Link
                        href={releasesLink}
                        className="group flex items-center gap-2 text-lg font-oswald uppercase tracking-widest hover:text-red-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
                    >
                        See All Releases
                        <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
