
'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '../lib/utils';
import RevealText from './RevealText';
import { motion } from 'framer-motion';
import Image from 'next/image';

export type CardContent = {
  id: string | number;
  title: string;
  description: string;
  image: string;
  bgClass?: string;
};

// Performance data
const performances: CardContent[] = [
  {
    id: 1,
    title: "Red Bull Spotlight 2020",
    description: "5-language freestyle finale - Runner Up • Bangalore • 10,000+ attendees",
    image: "/Loud_silence.jpg",
    bgClass: "bg-gradient-to-br from-red-600 to-black",
  },
  {
    id: 2,
    title: "Opening for Divine",
    description: "UB City, Bangalore 2021 - Gully Gang • 5,000+ attendees",
    image: "/Loud_silence.jpg",
    bgClass: "bg-gradient-to-br from-purple-600 to-black",
  },
  {
    id: 3,
    title: "NH7 Weekender",
    description: "Main Stage Performance - Pune Edition • 15,000+ attendees",
    image: "/Loud_silence.jpg",
    bgClass: "bg-gradient-to-br from-red-700 to-black",
  },
  {
    id: 4,
    title: "Mumbai Hip-Hop Festival",
    description: "Headline Act - Battle Royale • Mumbai • 12,000+ attendees",
    image: "/Loud_silence.jpg",
    bgClass: "bg-gradient-to-br from-orange-600 to-black",
  }
];

export default function PerformanceGrid() {
  const cardStackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const cardStack = cardStackRef.current;
    if (!cardStack) return;
    cardsRef.current = Array.from(cardStack.querySelectorAll('.card'));

    let isSwiping = false;
    let startX = 0;
    let currentX = 0;
    let animationFrameId: number | null = null;

    const getDuration = () => 300;

    const getActiveCard = () => cardsRef.current[0];

    const updatePositions = () => {
      cardsRef.current.forEach((card, i) => {
        const offset = i + 1;
        card.style.zIndex = `${100 - offset}`;
        card.style.transform = `perspective(700px) translateZ(${-12 * offset}px) translateY(${7 * offset}px) translateX(0px) rotateY(0deg)`;
        card.style.opacity = `1`;
      });
    };

    const applySwipeStyles = (deltaX: number) => {
      const card = getActiveCard();
      if (!card) return;
      const rotate = deltaX * 0.2;
      const opacity = 1 - Math.min(Math.abs(deltaX) / 100, 1) * 0.75;
      card.style.transform = `perspective(700px) translateZ(-12px) translateY(7px) translateX(${deltaX}px) rotateY(${rotate}deg)`;
      card.style.opacity = `${opacity}`;
    };

    const handleStart = (clientX: number) => {
      if (isSwiping) return;
      isSwiping = true;
      startX = currentX = clientX;
      const card = getActiveCard();
      if (card) {
        card.style.transition = 'none';
      }
    };

    const handleMove = (clientX: number) => {
      if (!isSwiping) return;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        currentX = clientX;
        const deltaX = currentX - startX;
        applySwipeStyles(deltaX);
        if (Math.abs(deltaX) > 50) handleEnd();
      });
    };

    const handleEnd = () => {
      if (!isSwiping) return;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);

      const deltaX = currentX - startX;
      const threshold = 50;
      const duration = getDuration();
      const card = getActiveCard();

      if (card) {
        card.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;

        if (Math.abs(deltaX) > threshold) {
          const direction = Math.sign(deltaX);
          card.style.transform = `perspective(700px) translateZ(-12px) translateY(7px) translateX(${direction * 300}px) rotateY(${direction * 20}deg)`;

          setTimeout(() => {
            card.style.transform = `perspective(700px) translateZ(-12px) translateY(7px) translateX(${direction * 300}px) rotateY(${-direction * 20}deg)`;
          }, duration / 2);

          setTimeout(() => {
            cardsRef.current = [...cardsRef.current.slice(1), card];
            updatePositions();
          }, duration);
        } else {
          applySwipeStyles(0);
        }
      }

      isSwiping = false;
      startX = currentX = 0;
    };

    cardStack.addEventListener('pointerdown', (e) => handleStart(e.clientX));
    cardStack.addEventListener('pointermove', (e) => handleMove(e.clientX));
    cardStack.addEventListener('pointerup', handleEnd);

    updatePositions();
  }, []);

  return (
    <section className="bg-transparent text-white relative overflow-hidden py-16" id="shows">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <RevealText
          text="STAGE EXPERIENCE"
          className="text-3xl md:text-5xl font-bold text-center font-oswald mb-4"
        />
        <p className="text-center text-gray-400 text-sm">Swipe to explore performances</p>
      </div>

      <div className="flex justify-center">
        <motion.section
          ref={cardStackRef}
          className={cn(
            "relative w-full max-w-md md:max-w-lg h-[500px] md:h-[600px] grid place-content-center touch-none select-none"
          )}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {performances.map(({ id, title, description, image, bgClass }) => (
            <motion.article
              key={id}
              className={cn(
                "card absolute inset-8 md:inset-12 rounded-2xl border border-white/20 shadow-2xl cursor-grab overflow-hidden transition-transform ease-in-out",
                bgClass
              )}
              whileHover={{ scale: 1.05, zIndex: 101 }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={image || "/Loud_silence.jpg"}
                  alt={title}
                  layout="fill"
                  objectFit="cover"
                  className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 font-oswald">
                    {title}
                  </h3>
                  <p className="text-white text-sm md:text-base opacity-90">
                    {description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.section>
      </div>
    </section>
  );
}
