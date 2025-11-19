
'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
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
  const [expandedTrack, setExpandedTrack] = useState<number | null>(1); // Featured track expanded by default

  const featuredTrack = tracks.find(t => t.featured);
  const otherTracks = tracks.filter(t => !t.featured);

  return (
    <section className="relative py-32 bg-black overflow-hidden" id="music">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 font-oswald uppercase">
            THE <span className="text-red-600">SOUND</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto tracking-wide">
            Experience the latest releases from Loud Silence. Stream now on all platforms.
          </p>
        </motion.div>

        {/* Featured Track Section */}
        {featuredTrack && (
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-32"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="relative w-full aspect-square"
              style={{ transformStyle: "preserve-3d" }}
              whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <Image
                src="/Loud_silence.jpg"
                alt={featuredTrack.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
                className="rounded-2xl shadow-2xl"
                priority
              />
            </motion.div>
            <div className="text-left space-y-6">
              <div>
                <p className="text-red-500 uppercase tracking-widest text-sm font-semibold mb-3">
                  {featuredTrack.record}
                </p>
                <h2 className="text-5xl md:text-6xl font-bold mb-4 font-oswald">
                  {featuredTrack.title}
                </h2>
                <p className="text-white/60 text-lg mb-2">
                  {featuredTrack.album} • {featuredTrack.year}
                </p>
                <p className="text-white/70 text-base leading-relaxed">
                  {featuredTrack.description}
                </p>
              </div>
              
              {/* Spotify Player */}
              <div className="w-full">
                <iframe
                  style={{ borderRadius: '12px' }}
                  src={featuredTrack.spotifyEmbedUrl}
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`${featuredTrack.title} Spotify Player`}
                ></iframe>
              </div>

              <a
                href={featuredTrack.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/70 hover:text-red-500 transition-all duration-300 group"
              >
                <span>Open in Spotify</span>
                <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        )}

        {/* More Tracks Section */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl font-bold text-center mb-16 font-oswald">MORE TRACKS</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {otherTracks.map((track, index) => (
              <motion.div
                key={track.id}
                className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 hover:border-red-600/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <div className="mb-6">
                  <h4 className="text-3xl font-bold text-white mb-2 font-oswald">
                    {track.title}
                  </h4>
                  <p className="text-white/60">
                    {track.album} • {track.year}
                  </p>
                  <p className="text-white/70 text-sm mt-3">
                    {track.description}
                  </p>
                </div>

                {/* Expandable Spotify Player */}
                {expandedTrack === track.id ? (
                  <div className="space-y-4">
                    <iframe
                      style={{ borderRadius: '12px' }}
                      src={track.spotifyEmbedUrl}
                      width="100%"
                      height="352"
                      frameBorder="0"
                      allowFullScreen
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      title={`${track.title} Spotify Player`}
                    ></iframe>
                    <button
                      onClick={() => setExpandedTrack(null)}
                      className="text-white/70 hover:text-white text-sm transition-all"
                    >
                      Hide Player
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setExpandedTrack(track.id)}
                    className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition-all duration-300"
                  >
                    <span>Play Now</span>
                    <ExternalLink size={16} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Visuals Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl font-bold text-center mb-12 font-oswald">VISUALS</h3>
          <div className="max-w-5xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://www.youtube.com/embed/Pjr_jxTHQ30"
                title="Loud Silence - Official Music Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
