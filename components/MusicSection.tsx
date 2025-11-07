'use client';

import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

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

// Media Control Card Component (MUI-inspired)
const MediaControlCard = ({ track, isPlaying, onPlayPause, isLoading, showLyrics, onToggleLyrics }: { 
  track: any; 
  isPlaying: boolean; 
  onPlayPause: (id: number) => void; 
  isLoading: boolean;
  showLyrics: boolean;
  onToggleLyrics: (id: number) => void;
}) => {
  return (
    <div className="flex bg-black border border-white/10 rounded-lg overflow-hidden hover:border-red-600 transition-all duration-300">
      <div className="flex flex-col flex-1">
        <div className="p-4">
          <h3 className="text-white text-lg font-oswald font-medium">{track.title}</h3>
          <p className="text-gray-400 text-sm">{track.artist}</p>
        </div>
        <div className="flex items-center px-4 pb-4">
          <button 
            onClick={() => onPlayPause(track.id)}
            disabled={isLoading}
            className={`p-2 rounded-full ${
              isPlaying 
                ? 'bg-red-600 text-white' 
                : isLoading 
                  ? 'bg-white/10 text-white/50 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-red-600 hover:text-white'
            } transition-all duration-300`}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
          <div className="ml-4">
            <p className="text-gray-400 text-sm">{track.duration}</p>
          </div>
          <button 
            onClick={() => onToggleLyrics(track.id)}
            className="ml-auto text-gray-400 hover:text-red-600 text-sm font-light tracking-widest uppercase"
          >
            {showLyrics ? 'HIDE LYRICS' : 'SHOW LYRICS'}
          </button>
        </div>
        
        {/* Lyrics Section
        {showLyrics && (
          <motion.div 
            className="px-4 pb-4 border-t border-white/10 pt-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <h4 className="text-red-600 text-sm font-oswald mb-2">LYRICS</h4>
            <div className="space-y-1">
              {track.lyrics.map((line: string, idx: number) => (
                <p key={idx} className="text-gray-300 text-sm font-light">{line}</p>
              ))}
            </div>
          </motion.div>
        )} */}
      </div>
      <div className="w-24 bg-gradient-to-br from-red-600 to-purple-900 flex items-center justify-center">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
        </svg>
      </div>
    </div>
  );
};

export default function MusicSection() {
  const [playingTrack, setPlayingTrack] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lyricsTrack, setLyricsTrack] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Handle play/pause
  const handlePlayPause = async (trackId: number) => {
    const track = tracks.find(t => t.id === trackId);
    
    if (!track) return;

    // If clicking the same track that's playing, pause it
    if (playingTrack === trackId && audioRef.current) {
      audioRef.current.pause();
      setPlayingTrack(null);
      setIsLoading(null);
      setError(null);
      return;
    }

    // Stop any currently playing track
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    // Create new audio element
    try {
      setIsLoading(trackId);
      setPlayingTrack(trackId);
      setError(null);
      
      // In a real implementation, we would use the actual audio URL
      // For this demo, we'll just simulate the loading
      setTimeout(() => {
        setIsLoading(null);
        // Simulate that playback failed since we don't have real audio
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

  // Handle lyrics toggle
  const handleToggleLyrics = (trackId: number) => {
    setLyricsTrack(lyricsTrack === trackId ? null : trackId);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <section className="relative py-20 bg-black" id="music">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-light tracking-tight mb-4 font-oswald">
            <span className="text-white">FEATURED</span>{' '}
            <span className="text-red-600">TRACKS</span>
          </h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto tracking-wide font-light">
            Explore the latest releases from Loud Silence
          </p>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto mb-8 p-4 bg-red-600/10 border border-red-600/30 rounded-lg"
          >
            <p className="text-red-600 text-center text-sm">{error}</p>
          </motion.div>
        )}

        {/* MUI-Style Media Control Cards */}
        <div className="space-y-6 max-w-2xl mx-auto">
          {tracks.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <MediaControlCard 
                track={track} 
                isPlaying={playingTrack === track.id} 
                onPlayPause={handlePlayPause}
                isLoading={isLoading === track.id}
                showLyrics={lyricsTrack === track.id}
                onToggleLyrics={handleToggleLyrics}
              />
            </motion.div>
          ))}
        </div>

        {/* Spotify Integration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-6 tracking-widest uppercase text-sm font-light">
            Listen to all tracks on Spotify
          </p>
          <motion.a
            href="https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-black border border-white/10 hover:border-red-600 text-white px-6 py-3 rounded-lg transition-all duration-300 font-light tracking-widest uppercase text-sm"
          >
            {/* Original Spotify Icon */}
            <svg className="w-5 h-5 text-green-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
              <path d="M8 12C8 10.5 9 8.5 12 8.5C15 8.5 16 10.5 16 12C16 13.5 15 15.5 12 15.5C9 15.5 8 13.5 8 12Z" />
              <path d="M12 17C13.5 17 15 16 15 14C15 12 13.5 11 12 11C10.5 11 9 12 9 14C9 16 10.5 17 12 17Z" />
            </svg>
            <span>Open in Spotify</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}