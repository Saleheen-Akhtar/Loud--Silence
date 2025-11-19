'use client';

import { motion } from 'framer-motion';
import { Play, Pause, Youtube, Mic } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import StaggeredReveal from './StaggeredReveal';
import MusicPlayerCard from './MusicPlayerCard';

const tracks = [
  {
    id: 1,
    title: "Nadaan",
    artist: "Loud Silence",
    duration: "3:42",
    featured: true,
    record: "Latest Single",
    audioUrl: "#",
    externalUrl: "https://open.spotify.com/album/5bWB9CIlDRGZDlU7M20Bim",
    album: "Nadaan",
    year: "2025",
    lyrics: [
      "Zindagi ek jungle hai, har kadam pe jungle hai",
      "Raste mein milte hain sapne, par sach mein milta hai dungla hai",
      "Nadaan hu main, par dil mein hai ilm ka noor",
      "Har raat mein ek naya sawal, har subah mein ek naya door"
    ]
  },
  {
    id: 2,
    title: "Overdose",
    artist: "Loud Silence",
    duration: "3:15",
    featured: false,
    record: "Popular Release",
    audioUrl: "#",
    externalUrl: "https://open.spotify.com/album/35O741UxighFqxHUfrHCBd",
    album: "Overdose",
    year: "2025",
    lyrics: [
      "Maine liya hai overdose, is shehron ki dawaiyon ka",
      "Har gali mein hai zehar, par main dhoondh raha hoon ilaaqon ka",
      "Mera rishta hai har kisi se, par koi nahi samajh sakta",
      "Mere shabd hain aag ke, jo har dil mein lagi rakh sakta"
    ]
  },
  {
    id: 3,
    title: "Ashwamedha",
    artist: "Loud Silence",
    duration: "4:08",
    featured: false,
    record: "Fan Favorite",
    audioUrl: "#",
    externalUrl: "https://open.spotify.com/album/2f7eeOTO8SyiQTX0UG19Gg",
    album: "Ashwamedha",
    year: "2025",
    lyrics: [
      "Ashwamedha ghoda daudta hai, har seema paar karke",
      "Mera raag hai har qafila mein, jo har dil ko choo karke",
      "Main hoon aandhi ka beta, jo har badra ko tod deta",
      "Mere geet hain aag ke, jo har zameen ko jal deta"
    ]
  }
];

export default function MusicSection() {
  const [playingTrack, setPlayingTrack] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlayPause = async (trackId: number) => {
    const track = tracks.find(t => t.id === trackId);
    if (!track) return;

    if (playingTrack === trackId && audioRef.current) {
      audioRef.current.pause();
      setPlayingTrack(null);
      setIsLoading(null);
      setError(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    try {
      setIsLoading(trackId);
      setPlayingTrack(trackId);
      setError(null);

      setTimeout(() => {
        setIsLoading(null);
        setError(`Streaming available on Spotify. This is a demo.`);
        setPlayingTrack(null);
      }, 1000);

    } catch (error) {
      console.error('Error setting up audio:', error);
      setError('Audio setup failed. This is a demo with sample tracks.');
      setPlayingTrack(null);
      setIsLoading(null);
      audioRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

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
            Dive into the latest releases from Loud Silence.
          </p>
        </motion.div>

        {/* Featured Track Section */}
        {featuredTrack && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="relative w-full aspect-square"
              style={{ transformStyle: "preserve-3d" }}
              whileHover={{ rotateY: 15, rotateX: -15, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <img
                src="/Loud_silence.jpg"
                alt={featuredTrack.title}
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>
            <div className="text-left">
              <p className="text-red-500 uppercase tracking-widest mb-2">{featuredTrack.record}</p>
              <h2 className="text-4xl md:text-6xl font-bold mb-4 font-oswald">{featuredTrack.title}</h2>
              <p className="text-white/70 text-lg mb-6">From the album "{featuredTrack.album}" ({featuredTrack.year})</p>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handlePlayPause(featuredTrack.id)}
                  className="bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-red-700 transition-all duration-300 flex items-center"
                >
                  {playingTrack === featuredTrack.id ? <Pause className="mr-2" /> : <Play className="mr-2" />}
                  {playingTrack === featuredTrack.id ? 'PAUSE' : 'PLAY'}
                </button>
                <a
                  href={featuredTrack.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-all"
                >
                  Listen on Spotify
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Visuals Section */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl font-bold text-center mb-12 font-oswald">VISUALS</h3>
          <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/Pjr_jxTHQ30"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </motion.div>

        {/* Other Tracks Section */}
        <div className="mb-24">
          <h3 className="text-4xl font-bold text-center mb-12 font-oswald">DISCOGRAPHY</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherTracks.map((track, index) => (
              <motion.div
                key={track.id}
                className="bg-black/50 border border-white/10 rounded-xl p-6 text-left hover:border-red-600 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-2xl font-semibold text-white mb-1 font-oswald">{track.title}</h4>
                    <p className="text-white/60">{track.album} ({track.year})</p>
                  </div>
                  <p className="text-white/50">{track.duration}</p>
                </div>
                <button
                  onClick={() => handlePlayPause(track.id)}
                  className="text-red-500 hover:text-white transition-all flex items-center"
                >
                  <Mic className="mr-2" size={16} />
                  Listen Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Discovery Section */}
        <div>
          <h3 className="text-4xl font-bold text-center mb-12 font-oswald">DISCOVERY</h3>
          <div className="flex justify-center">
            <MusicPlayerCard />
          </div>
        </div>

      </div>
    </section>
  );
}