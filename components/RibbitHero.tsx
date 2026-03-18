'use client';

import { motion } from 'framer-motion';
import { Play, Pause, ArrowDown } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef } from 'react';

const heroImages = [
    { src: '/Loud_silence.jpg', alt: 'Loud Silence Portrait', rotate: -5 },
    { src: '/silence.webp', alt: 'Loud Silence Performance', rotate: 5 },
];

const roles = [
    "LYRICIST",
    "EMCEE",
    "PERFORMER",
    "REBEL"
];

export default function RibbitHero() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Circle properties for the progress ring
    const radius = 46; // Radius of the circle
    const circumference = 2 * Math.PI * radius;

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const current = audioRef.current.currentTime;
            const duration = audioRef.current.duration;
            const p = (current / duration) * 100;
            setProgress(p);
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
        setProgress(0);
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
        }
    };

    return (
        <section className="relative min-h-screen bg-black text-white overflow-hidden flex flex-col justify-center px-4 md:px-8 pt-24 pb-12">
            {/* Hidden Audio Element */}
            <audio
                ref={audioRef}
                src="/writers_block.mp3"
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
                preload="metadata" // Ensure we have duration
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
                                type: "spring",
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
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Play Button */}
                <div className="lg:col-span-2 flex justify-end lg:justify-center">
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={togglePlay}
                        className="relative w-24 h-24 md:w-28 md:h-28 rounded-full bg-red-600 flex items-center justify-center text-black shadow-lg hover:bg-white hover:text-red-600 transition-colors duration-300 group z-20"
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
                                stroke="currentColor" // Inherits text color (black then red on hover)
                                strokeWidth="4"
                                fill="transparent"
                                className="opacity-20"
                            />
                            <circle
                                cx="50"
                                cy="50"
                                r={radius}
                                stroke="currentColor" // Inherits text color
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
                </div>
            </div>

            {/* Bottom Section: Big Typography "Ribbit is a..." */}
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
                            repeatType: "reverse"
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
