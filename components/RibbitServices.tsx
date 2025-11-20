'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const services = [
    {
        id: "01",
        title: "Live Performances",
        description: "High energy shows for clubs, festivals, and private events.",
        tags: ["Concerts", "Festivals", "Tours"]
    },
    {
        id: "02",
        title: "Collaborations",
        description: "Feature verses, hooks, and co-writing for artists and producers.",
        tags: ["Features", "Songwriting", "Hooks"]
    },
    {
        id: "03",
        title: "Workshops & Talks",
        description: "Sharing the journey of hip-hop, lyricism, and self-expression.",
        tags: ["Education", "Mentoring", "Speaking"]
    },
    {
        id: "04",
        title: "Brand Partnerships",
        description: "Authentic representation for brands aligning with street culture.",
        tags: ["Ambassador", "Content", "Events"]
    }
];

export default function RibbitServices() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="py-24 bg-black text-white border-t border-neutral-900">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                <div className="mb-16 md:mb-24 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-oswald text-5xl md:text-7xl font-bold uppercase tracking-tighter"
                    >
                        What We <br /><span className="text-neutral-800">Bring</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col justify-center"
                    >
                        <p className="text-xl text-neutral-400 leading-relaxed">
                            From the studio to the stage, Loud Silence delivers authentic, raw, and high-impact experiences.
                        </p>
                    </motion.div>
                </div>

                <div className="flex flex-col">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="group border-t border-neutral-800 py-12 md:py-16 flex flex-col md:flex-row gap-8 md:items-start transition-colors hover:bg-neutral-900/30 px-4"
                        >
                            <div className="md:w-1/12">
                                <span className="font-mono text-sm text-red-600">/{service.id}</span>
                            </div>

                            <div className="md:w-5/12">
                                <h3 className="font-oswald text-4xl md:text-5xl font-bold uppercase mb-4 group-hover:text-red-600 transition-colors">
                                    {service.title}
                                </h3>
                                <div className="flex gap-2 flex-wrap">
                                    {service.tags.map(tag => (
                                        <span key={tag} className="text-xs font-mono border border-neutral-700 px-2 py-1 rounded-full text-neutral-500">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="md:w-4/12">
                                <p className="text-lg text-neutral-400 group-hover:text-white transition-colors">
                                    {service.description}
                                </p>
                            </div>

                            <div className="md:w-2/12 flex justify-end items-start">
                                <motion.div
                                    animate={{
                                        x: hoveredIndex === index ? 0 : -10,
                                        opacity: hoveredIndex === index ? 1 : 0.3
                                    }}
                                >
                                    <ArrowRight size={32} className="text-red-600" />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                    <div className="border-t border-neutral-800" />
                </div>

            </div>
        </section>
    );
}
