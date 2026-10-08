'use client';

import { motion } from 'framer-motion';
import { Play, Pause, ArrowDown, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const heroImages = [
    { src: '/Loud_silence.jpg', alt: 'Loud Silence Portrait', rotate: -5 },
    { src: '/silence.webp', alt: 'Loud Silence Performance', rotate: 5 },
];

const roles = [
    'LYRICIST',
    'EMCEE',
    'PERFORMER',
    'REBEL'
];

const spotifyTrackUrl = 'https://open.spotify.com/track/0pZ7P7swRSTuaFTmscDxcN?si=d79354287aab4249';

export default function RibbitHero() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [audioError, setAudioError] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Circle properties for the progress ring
    const radius = 46;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handlePlay = () => {
            setIsPlaying(true);
            setAudioError(null);
        };

        const handlePause = () => {
            setIsPlaying(false);
        };

        const handleEnded = () => {
            setIsPlaying(false);
            setProgress(0);
            audio.currentTime = 0;
        };

        const handleTimeUpdate = () => {
            const duration = audio.duration;
            if (!duration || Number.isNaN(duration)) {
                setProgress(0);
                return;
            }

            const current = audio.currentTime;
            setProgress((current / duration) * 100);
        };

        const handleError = () => {
            setAudioError('Audio is unavailable right now. Use Spotify instead.');
            setIsPlaying(false);
            setProgress(0);
        };

        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('error', handleError);

        return () => {
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('timeupdate', handleTimeUpdate);
            audio.removeEventListener('error', handleError);
        };
    }, []);

    const togglePlay = async () => {
        const audio = audioRef.current;
        if (!audio || audioError) return;

        try {
            if (audio.paused) {
                await audio.play();
            } else {
                audio.pause();
            }
        } catch {
            setAudioError('Playback failed. Try listening on Spotify.');
            setIsPlaying(false);
        }
    };

    return (
        <section className="relative min-h-screen bg-black text-white overflow-hidden flex flex-col justify-center px-4 md:px-8 pt-24 pb-12">
            {/* Hidden Audio Element */}
            <audio
                ref={audioRef}
                src="/Writer's-Block.mp3"
                preload="metadata"
            />

            {/* Top Section: Intro + Images + Play */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full max-w-7xl mx-auto mb-12 md:mb-24">

                {/* "Howdy we are" Equivalent */}
                <div className="lg:col-span-2 text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="font-oswald text-lg md:text-xl text-neutral-400 uppercase tracking-widest"
                    >
                        The Voice<br />of the<br />Unheard
                    </motion.div>
                </div>

                {/* Images Row (The "Characters") */}
                <div className="lg:col-span-8 flex flex-wrap justify-center gap-6 md:gap-12 items-center relative min-h-[300px]">
                    {heroImages.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                            animate={{ opacity: 1, scale: 1, rotate: img.rotate }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.2,
                                type: 'spring',
                                stiffness: 100
                            }}
                            whileHover={{
                                scale: 1.1,
                                rotate: 0,
                                zIndex: 10,
                                transition: { duration: 0.3 }
                            }}
                            className="relative w-48 h-64 md:w-64 md:h-80 rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl"
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                sizes="(max-width: 768px) 192px, 256px"
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Play Button */}
                <div className="lg:col-span-2 flex flex-col justify-end lg:justify-center items-center gap-3">
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5, type: 'spring' }}
                        whileHover={audioError ? undefined : { scale: 1.05 }}
                        whileTap={audioError ? undefined : { scale: 0.95 }}
                        onClick={togglePlay}
                        disabled={Boolean(audioError)}
                        aria-label={audioError ? 'Audio unavailable' : isPlaying ? 'Pause audio' : 'Play audio'}
                        aria-pressed={isPlaying}
                        aria-describedby="hero-audio-status"
                        className="relative w-24 h-24 md:w-28 md:h-28 rounded-full bg-red-600 flex items-center justify-center text-black shadow-lg hover:bg-white hover:text-red-600 transition-colors duration-300 group z-20 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-400 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                    >
                        {/* Progress Ring */}
                        <svg
                            className="absolute top-0 left-0 w-full h-full -rotate-90 pointer-events-none"
                            viewBox="0 0 100 100"
                        >
                            <circle
                                cx="50"
                                cy="50"
                                r={radius}
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="transparent"
                                className="opacity-20"
                            />
                            <circle
                                cx="50"
                                cy="50"
                                r={radius}
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="transparent"
                                strokeDasharray={circumference}
                                strokeDashoffset={circumference - (progress / 100) * circumference}
                                strokeLinecap="round"
                                className="transition-all duration-200 ease-linear"
                            />
                        </svg>

                        {isPlaying ? (
                            <Pause size={32} fill="currentColor" className="relative z-10" />
                        ) : (
                            <Play size={32} fill="currentColor" className="relative z-10 ml-1" />
                        )}
                    </motion.button>

                    {audioError && (
                        <div id="hero-audio-status" role="status" aria-live="polite" className="text-xs text-red-400 text-center max-w-[180px] flex flex-col items-center gap-2">
                            <span className="inline-flex items-center gap-1"><AlertCircle size={14} /> {audioError}</span>
                            <Link
                                href={spotifyTrackUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
                            >
                                Open on Spotify
                            </Link>
                        </div>
                    )}
                    {!audioError && (
                        <span id="hero-audio-status" className="sr-only" role="status" aria-live="polite">
                            {isPlaying ? 'Now playing audio preview' : 'Audio preview paused'}
                        </span>
                    )}
                </div>
            </div>

            {/* Bottom Section */}
            <div className="w-full max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="flex flex-col md:flex-row items-baseline gap-4 mb-4"
                >
                    <span className="font-oswald text-xl text-neutral-500 tracking-widest uppercase">Loud Silence is a</span>
                    <motion.div
                        className="h-[1px] flex-grow bg-neutral-800"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                    />
                </motion.div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 leading-none">
                    {roles.map((role, index) => (
                        <motion.span
                            key={role}
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.8,
                                delay: 1 + (index * 0.1),
                                ease: [0.33, 1, 0.68, 1]
                            }}
                            className={`font-oswald text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter ${
                                index % 2 === 0 ? 'text-white' : 'text-neutral-800'
                            }`}
                        >
                            {role}
                        </motion.span>
                    ))}
                </div>

                <div className="mt-8 md:mt-12 flex flex-col md:flex-row justify-between items-end">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="max-w-md text-neutral-400 text-lg leading-relaxed"
                    >
                        Bangalore-based rapper turning pain into poetry and silence into sound.
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatType: 'reverse'
                        }}
                        className="mt-8 md:mt-0"
                    >
                        <ArrowDown size={32} className="text-red-600" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
