'use client';

import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

type Performance = {
  id: string | number;
  title: string;
  location: string;
  date: string;
  attendees: string;
  type: "Headline" | "Support" | "Festival" | "Finalist" | "Judge";
};

// Updated performance data based on artist bio
const performances: Performance[] = [
  {
    id: 1,
    title: "Royal Stag \"Live It Large\" Tour",
    location: "5 Cities, India",
    date: "2021-24",
    attendees: "20,000+",
    type: "Support"
  },
  {
    id: 2,
    title: "Red Bull Spotlight Finale",
    location: "Mumbai, IN",
    date: "2020",
    attendees: "Finalist",
    type: "Finalist"
  },
  {
    id: 3,
    title: "Goa Hip-Hop Festival",
    location: "Goa, IN",
    date: "2022",
    attendees: "5,000+",
    type: "Festival"
  },
  {
    id: 4,
    title: "Opening for Ayushmann Khurrana",
    location: "Sunday Soul Sante, Bangalore",
    date: "2019",
    attendees: "10,000+",
    type: "Support"
  },
  {
    id: 5,
    title: "Opening for Divine (Gully Gang)",
    location: "UB City, Bangalore",
    date: "2019",
    attendees: "8,000+",
    type: "Support"
  },
  {
    id: 6,
    title: "Opening for Seedhe Maut",
    location: "Gylt & Fandom, Bangalore",
    date: "2023",
    attendees: "Sold Out",
    type: "Support"
  },
  {
    id: 7,
    title: "Oho Scene Change (Hosted by Raftaar)",
    location: "Online / Mumbai",
    date: "2021",
    attendees: "Runner Up",
    type: "Finalist"
  },
  {
    id: 8,
    title: "Opening for Chris Gayle",
    location: "Virginia Mall, Bangalore",
    date: "2019",
    attendees: "5,000+",
    type: "Support"
  }
];

export default function PerformanceGrid() {
  const [hoveredId, setHoveredId] = useState<string | number | null>(null);

  return (
    <section className="py-24 bg-black text-white" id="shows">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-neutral-800 pb-8">
            <div>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-oswald text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-2"
                >
                    Live <span className="text-red-600">Acts</span>
                </motion.h1>
                <p className="text-neutral-500 font-mono text-sm uppercase tracking-widest">
                    Past & Upcoming Shows
                </p>
            </div>

            <div className="mt-8 md:mt-0">
                 <button className="bg-white text-black font-oswald uppercase px-8 py-3 font-bold hover:bg-red-600 hover:text-white transition-colors">
                    Book for 2025
                 </button>
            </div>
        </div>

        {/* List View */}
        <div className="flex flex-col">
            {performances.map((show, index) => (
                <motion.div
                    key={show.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    onMouseEnter={() => setHoveredId(show.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="group relative border-b border-neutral-800 py-12 flex flex-col md:flex-row items-baseline gap-6 hover:bg-neutral-900/30 transition-colors px-4 cursor-default"
                >
                    {/* Date/Year */}
                    <div className="w-full md:w-1/12">
                        <span className="font-mono text-neutral-500 text-sm">
                            {show.date}
                        </span>
                    </div>

                    {/* Main Content */}
                    <div className="w-full md:w-5/12">
                        <h3 className="font-oswald text-3xl md:text-4xl font-bold uppercase mb-2 group-hover:text-red-600 transition-colors">
                            {show.title}
                        </h3>
                        <div className="flex items-center gap-2 text-neutral-400">
                            <MapPin size={16} />
                            <span className="text-sm font-mono uppercase">{show.location}</span>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="w-full md:w-4/12 flex flex-col justify-center">
                        <div className="flex gap-4 mb-2">
                            <span className={`px-3 py-1 border border-neutral-700 rounded-full text-xs font-mono uppercase ${show.type === 'Finalist' ? 'text-yellow-500 border-yellow-500/50' : 'text-neutral-500'}`}>
                                {show.type}
                            </span>
                        </div>
                        <p className="text-neutral-500 text-sm">
                            Status: <span className="text-white">{show.attendees}</span>
                        </p>
                    </div>

                    {/* Action */}
                    <div className="w-full md:w-2/12 flex justify-end">
                        <motion.div
                            animate={{
                                opacity: hoveredId === show.id ? 1 : 0.2,
                                x: hoveredId === show.id ? 0 : -10
                            }}
                        >
                            <ArrowUpRight size={40} className="text-red-600" />
                        </motion.div>
                    </div>
                </motion.div>
            ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 p-12 border border-neutral-800 bg-neutral-900/20 text-center">
            <h3 className="font-oswald text-3xl md:text-4xl font-bold uppercase mb-4">
                Want Loud Silence at your city?
            </h3>
            <p className="text-neutral-400 mb-8 max-w-xl mx-auto">
                We are constantly adding new dates. Reach out to the management team for booking inquiries.
            </p>
            <a href="/contact" className="inline-block border-b-2 border-red-600 text-xl font-oswald uppercase hover:text-red-600 transition-colors pb-1">
                Contact Management
            </a>
        </div>

      </div>
    </section>
  );
}
