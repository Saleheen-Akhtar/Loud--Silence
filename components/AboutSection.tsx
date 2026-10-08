'use client';

import { motion } from 'framer-motion';
import { Trophy, Mic, Award, GitBranch, Users, Star } from 'lucide-react';
import Image from 'next/image';

const languages = [
  { name: 'English', script: 'Global Flow' },
  { name: 'Hindi', script: 'हिंदी' },
  { name: 'Kannada', script: 'ಕನ್ನಡ' },
  { name: 'Bengali', script: 'বাংলা' },
  { name: 'Dakhni', script: 'دکنی' },
];

const accolades = [
  {
    icon: <Trophy size={32} />,
    title: "Competition Veteran",
    description: "Bangalore Winner & National Finalist at Red Bull Spotlight, and Runner Up in Raftaar's 'Oho Scene Change' competition."
  },
  {
    icon: <Mic size={32} />,
    title: "Stage Presence",
    description: "Opened for French Montana, Seedhe Maut, Divine (Gully Gang), Ayushmann Khurrana, and Chris Gayle, and returned to headline The Humming Tree after a decade."
  },
  {
    icon: <GitBranch size={32} />,
    title: "National Tours",
    description: "Completed a 5-city Royal Stag 'Live It Large' tour for 3 consecutive years with the Graffiti Crew."
  },
  {
    icon: <Users size={32} />,
    title: "Community & Battle Leagues",
    description: "Headlined #BBQ1 (Wanandaf)—Karnataka's first battle rap league—and founded 'The Umbrella Project' and 'Indian Rap League'."
  },
  {
    icon: <Award size={32} />,
    title: "Records, Press & Charts",
    description: "Featured in LURU Magazine (Issue #5: The Music Edit), Guinness World Record participant (track '7500'), iTunes Top 100 artist, and performer at Goa Hip-Hop Festival, Red Bull BC One, and Serendipity Arts Festival."
  },
  {
    icon: <Star size={32} />,
    title: "Judge, Panelist & Brands",
    description: "Brand collaboration with MAX URB_N (@max_urban), judged two major rap competitions (including The Rap Hunt), and panelist with Project DEFY on 'How Rap Became an Alternate Career'."
  }
];

export default function AboutSection() {
  return (
    <section className="bg-black text-white" id="about">

        {/* Hero Banner - Text Only */}
        <div className="pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto border-b border-neutral-800">
             <motion.h1
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-oswald text-6xl md:text-9xl font-bold uppercase tracking-tighter leading-none mb-8"
            >
                The <br /><span className="text-red-600">Story</span>
            </motion.h1>
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                <p className="font-mono text-neutral-500 uppercase tracking-widest text-sm max-w-xs">
                    From the streets of Cottonpet to the heart of Indian Hip-Hop.
                </p>
                <p className="text-xl md:text-2xl text-neutral-300 max-w-2xl font-light leading-relaxed">
                    A writer carved out of dirt, turning pain into poetry and silence into sound. This is the journey of Shubhankar Das.
                </p>
            </div>
        </div>

        {/* Image & Bio Split */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Image Side */}
                <div className="relative">
                    <div className="sticky top-24">
                        <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-900 grayscale hover:grayscale-0 transition-all duration-700">
                            <Image
                                src="/Loud_silence.jpg"
                                alt="Loud Silence Portrait"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 border border-white/10" />
                        </div>
                        <div className="mt-4 flex justify-between items-center font-mono text-xs text-neutral-500 uppercase">
                            <span>Est. 2014</span>
                            <span>Bangalore, IN</span>
                        </div>
                    </div>
                </div>

                {/* Text Side */}
                <div className="space-y-12 text-lg md:text-xl text-neutral-400 leading-relaxed font-light">
                    <div>
                        <strong className="text-white font-oswald uppercase text-2xl block mb-2">Origin</strong>
                        <p>
                            Born and raised in the raw, unfiltered lanes of Cottonpet, Bangalore, Shubhankar Das carries the spirit of struggle in every verse. Growing up misunderstood, he shaped his own vision of truth through words and rhythm.
                        </p>
                    </div>
                    <div>
                        <strong className="text-white font-oswald uppercase text-2xl block mb-2">Resistance</strong>
                        <p>
                            Rejection didn&apos;t break him—it fueled him. Instead of fighting with rage, he chose mastery. He learned the language he was shunned for until it became his strongest weapon.
                        </p>
                    </div>
                    <div>
                        <strong className="text-white font-oswald uppercase text-2xl block mb-2">Evolution</strong>
                        <p>
                            From Mc Zombii to <span className="text-red-600">Loud Silence</span>. The rage and rebellion evolved into reflection and wisdom. A symbol of growth, maturity, and truth.
                        </p>
                    </div>
                    <div className="pt-4 border-t border-neutral-800">
                        <strong className="text-white font-oswald uppercase text-2xl block mb-4">
                            Multilingual <span className="text-red-600">Fusion</span>
                        </strong>
                        <p className="mb-6 text-base md:text-lg text-neutral-400">
                            Pioneering a 5-language lyrical flow across Indian hip-hop and trap-metal:
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {languages.map((lang) => (
                                <div
                                    key={lang.name}
                                    className="border border-neutral-800 bg-neutral-950 px-4 py-3 hover:border-red-600/60 transition-colors"
                                >
                                    <span className="block font-oswald uppercase text-white text-base tracking-wide">
                                        {lang.name}
                                    </span>
                                    <span className="block font-mono text-xs text-red-600 mt-0.5">
                                        {lang.script}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Accolades Grid */}
        <div className="border-t border-neutral-800 bg-neutral-950 py-24 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-4">
                        Milestones & <span className="text-red-600">Accolades</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {accolades.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="mb-6 text-red-600 opacity-80 group-hover:opacity-100 transition-opacity">
                                {item.icon}
                            </div>
                            <h3 className="font-oswald text-2xl font-bold uppercase mb-3 text-white group-hover:text-red-600 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-neutral-500 leading-relaxed border-l border-neutral-800 pl-4 group-hover:border-red-600 transition-colors">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}
