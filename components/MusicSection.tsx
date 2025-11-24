'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

const tracks = [
  {
    id: 1,
    title: "Nadaan",
    artist: "Loud Silence",
    featured: true,
    record: "Latest Single",
    spotifyUrl: "https://open.spotify.com/album/5bWB9CIlDRGZDlU7M20Bim",
    spotifyEmbedUrl: "https://open.spotify.com/embed/album/5bWB9CIlDRGZDlU7M20Bim?utm_source=generator",
    album: "Nadaan",
    year: "2025",
    description: "The latest single from Loud Silence - a powerful blend of contemporary sounds and raw emotion."
  },
  {
    id: 2,
    title: "Overdose",
    artist: "Loud Silence",
    featured: false,
    record: "Popular Release",
    spotifyUrl: "https://open.spotify.com/album/35O741UxighFqxHUfrHCBd",
    spotifyEmbedUrl: "https://open.spotify.com/embed/album/35O741UxighFqxHUfrHCBd?utm_source=generator",
    album: "Overdose",
    year: "2025",
    description: "An intense journey through sound and rhythm."
  },
  {
    id: 3,
    title: "Ashwamedha",
    artist: "Loud Silence",
    featured: false,
    record: "Fan Favorite",
    spotifyUrl: "https://open.spotify.com/album/2f7eeOTO8SyiQTX0UG19Gg",
    spotifyEmbedUrl: "https://open.spotify.com/embed/album/2f7eeOTO8SyiQTX0UG19Gg?utm_source=generator",
    album: "Ashwamedha",
    year: "2025",
    description: "A sonic exploration that pushes boundaries."
  }
];

export default function MusicSection() {
  const [hoveredTrack, setHoveredTrack] = useState<number | null>(null);
  const featuredTrack = tracks.find(t => t.featured);
  const otherTracks = tracks.filter(t => !t.featured);

  return (
    <section className="py-24 bg-black text-white" id="music">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="mb-20 border-b border-neutral-800 pb-12">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-oswald text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-4"
            >
                The <span className="text-red-600">Sound</span>
            </motion.h1>
            <p className="text-xl text-neutral-400 max-w-2xl">
                Raw emotion, heavy bars, and the silence between the noise.
            </p>
        </div>

        {/* Featured Track - Ribbit Style (Large, Architectural) */}
        {featuredTrack && (
            <div className="mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                    <div className="lg:col-span-7 relative group">
                        <div className="relative aspect-square md:aspect-[16/9] overflow-hidden bg-neutral-900">
                             <Image
                                src="/Loud_silence.jpg"
                                alt={featuredTrack.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                                <span className="inline-block px-3 py-1 mb-4 border border-red-600 text-red-600 text-xs font-mono uppercase tracking-widest bg-black/50 backdrop-blur-sm">
                                    {featuredTrack.record}
                                </span>
                                <h2 className="font-oswald text-5xl md:text-7xl font-bold uppercase mb-2 leading-none">
                                    {featuredTrack.title}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-8">
                        <div>
                            <p className="text-2xl text-white font-oswald uppercase mb-2">
                                {featuredTrack.album} <span className="text-neutral-600">{'//'}</span> {featuredTrack.year}
                            </p>
                            <p className="text-neutral-400 text-lg leading-relaxed border-l-2 border-red-600 pl-6">
                                {featuredTrack.description}
                            </p>
                        </div>

                        <div className="bg-neutral-900 p-4">
                             <iframe
                                src={featuredTrack.spotifyEmbedUrl}
                                width="100%"
                                height="152"
                                frameBorder="0"
                                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                loading="lazy"
                                className="rounded-none"
                            />
                        </div>

                        <a
                            href={featuredTrack.spotifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-4 text-lg font-oswald uppercase tracking-widest hover:text-red-600 transition-colors"
                        >
                            Stream on Spotify <ExternalLink size={20} />
                        </a>
                    </div>
                </div>
            </div>
        )}

        {/* Discography List - RibbitServices Style */}
        <div className="mb-24">
            <h3 className="font-mono text-sm text-neutral-500 uppercase tracking-wider mb-8">
                Discography
            </h3>

            <div className="border-t border-neutral-800">
                {otherTracks.map((track, index) => (
                    <motion.div
                        key={track.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        onMouseEnter={() => setHoveredTrack(track.id)}
                        onMouseLeave={() => setHoveredTrack(null)}
                        className="group border-b border-neutral-800 py-8 flex flex-col md:flex-row items-center gap-8 hover:bg-neutral-900/30 transition-colors px-4"
                    >
                        <div className="w-full md:w-1/12 font-mono text-neutral-600 text-sm">
                            {track.year}
                        </div>

                        <div className="w-full md:w-4/12">
                             <h4 className="font-oswald text-3xl font-bold uppercase group-hover:text-red-600 transition-colors">
                                {track.title}
                             </h4>
                             <p className="text-neutral-500 text-sm">{track.album}</p>
                        </div>

                        <div className="w-full md:w-5/12 text-neutral-400 text-sm md:text-base">
                            {track.description}
                        </div>

                        <div className="w-full md:w-2/12 flex justify-end gap-4">
                             <a
                                href={track.spotifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`p-3 border border-neutral-700 rounded-full hover:bg-white hover:text-black hover:border-white transition-all ${hoveredTrack === track.id ? 'opacity-100' : 'opacity-50'}`}
                             >
                                <Play size={20} fill="currentColor" />
                             </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>

         {/* Visuals - Architectural Video Embed */}
         <div>
            <div className="flex justify-between items-end mb-8">
                <h3 className="font-oswald text-4xl font-bold uppercase">Visuals</h3>
                <span className="hidden md:block font-mono text-red-600 text-xs tracking-widest uppercase">
                    Latest Release
                </span>
            </div>

            <div className="relative w-full aspect-video bg-neutral-900">
                 <iframe
                    src="https://www.youtube.com/embed/Pjr_jxTHQ30"
                    title="Loud Silence - Official Music Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                ></iframe>
            </div>
         </div>

      </div>
    </section>
  );
}
