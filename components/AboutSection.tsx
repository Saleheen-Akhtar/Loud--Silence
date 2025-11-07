'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

const achievements = [
  {
    title: "Red Bull Spotlight 2020",
    description: "Runner-up with groundbreaking 5-language freestyle performance",
    year: "2020",
    highlight: true
  },
  {
    title: "Guinness World Record",
    description: "Featured artist on record-breaking track '7500'",
    year: "2021",
    highlight: true
  },
  {
    title: "iTunes Chart Domination",
    description: "Multiple tracks charted on iTunes Top 100",
    year: "2020-2021"
  },
  {
    title: "Major Stage Performances",
    description: "Opened for Divine, Seedhe Maut, Red Bull BC One",
    year: "2017-2021"
  },
  {
    title: "Multilingual Mastery",
    description: "Pioneered fusion of 5 languages in hip-hop",
    year: "2014-Present"
  },
  {
    title: "Underground to Mainstream",
    description: "Built following through shows and festivals across India",
    year: "2014-Present"
  }
];

const languages = [
  { name: "English", native: "Global Flow" },
  { name: "Hindi", native: "हिंदी" },
  { name: "Kannada", native: "ಕನ್ನಡ" },
  { name: "Bengali", native: "বাংলা" },
  { name: "Dakhni", native: "دکنی" }
];

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Slide in from bottom animation
  const slideUpVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  // Scale in animation
  const scaleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section ref={containerRef} className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          variants={slideUpVariants}
          className="text-center mb-20"
        >
          <h3 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
            <span className="text-white">THE</span>{' '}
            <span className="text-red-600">JOURNEY</span>
          </h3>
          <p className="text-xl text-white/70 max-w-3xl mx-auto tracking-wide font-light">
            From Bangalore streets to international recognition - the story of Shubhankar Das
          </p>
        </motion.div>

        {/* Centered Image */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          variants={scaleVariants}
          className="flex justify-center mb-20"
        >
          <div className="relative w-full max-w-2xl">
            <motion.img
              src="/Loud_silence.jpg"
              alt="Shubhankar Das - Loud Silence"
              className="mx-auto rounded-full w-64 h-64 object-cover border-4 border-red-600 shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            />
            <div className="absolute inset-0 rounded-full border-4 border-red-600 animate-ping opacity-20"></div>
          </div>
        </motion.div>

        {/* Story Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          variants={slideUpVariants}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <div className="space-y-6">
            <p className="text-xl text-white/80 leading-relaxed tracking-wide font-light">
              Since 2014, <span className="text-red-600 font-medium">Loud Silence</span> has been 
              transforming words into weapons, crafting a unique sonic identity that blends raw hip-hop 
              energy with unparalleled multilingual lyrical mastery.
            </p>
            
            <p className="text-xl text-white/80 leading-relaxed tracking-wide font-light">
              Known beyond the hip-hop circuit as <span className="text-white font-medium">Shubhankar Das</span>, 
              the artist has dedicated nearly a decade to honing his craft, expanding into diverse sub-genres 
              like trap metal and rock while constantly exploring new creative frontiers.
            </p>

            <div className="pt-6">
              <p className="text-2xl text-red-600 italic leading-relaxed tracking-wide font-light">
                &quot;Life is a freestyle.&quot;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Languages - New Card Design */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          variants={slideUpVariants}
          className="text-center mb-20"
        >
          <h4 className="text-3xl font-light text-white mb-12 tracking-wide">
            MULTILINGUAL <span className="text-red-600">MASTERY</span>
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {languages.map((language, index) => (
              <motion.div
                key={language.name}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                variants={scaleVariants}
                className="group relative"
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="relative p-4 bg-black border-2 border-white/20 rounded-lg overflow-hidden">
                  {/* Hover Fill Effect */}
                  <motion.div 
                    className="absolute inset-0 bg-red-600 z-0"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                  
                  <div className="relative z-10">
                    <div className="text-white text-lg font-light mb-1 group-hover:text-black transition-colors duration-300">
                      {language.name}
                    </div>
                    <div className="text-white/70 text-xs tracking-wide font-light group-hover:text-black/80 transition-colors duration-300">
                      {language.native}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements - New Card Design */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          variants={slideUpVariants}
          className="max-w-6xl mx-auto mb-20"
        >
          <motion.h4
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            variants={slideUpVariants}
            className="text-3xl font-light text-white mb-12 text-center tracking-wide"
          >
            MILESTONES & <span className="text-red-600">ACHIEVEMENTS</span>
          </motion.h4>
          
          {/* Stacked Card Layout */}
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial="hidden"
                whileInView="visible"
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, x: -50 },
                  visible: { opacity: 1, x: 0 }
                }}
                className="group"
              >
                <div className={`
                  relative p-6 bg-black border-l-4 rounded-r-lg
                  transition-all duration-500 overflow-hidden
                  ${achievement.highlight 
                    ? 'border-red-600 bg-gradient-to-r from-red-600/5 to-transparent' 
                    : 'border-white/20 hover:border-red-600'
                  }
                `}>
                  {/* Slide-in accent bar */}
                  <motion.div 
                    className="absolute left-0 top-0 bottom-0 w-1 bg-red-600"
                    initial={{ scaleY: 0 }}
                    whileHover={{ scaleY: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Year with floating animation */}
                  <motion.div 
                    className="text-red-600 text-sm tracking-widest uppercase font-light mb-3"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {achievement.year}
                  </motion.div>
                  
                  {/* Title with underline animation */}
                  <div className="relative inline-block mb-3">
                    <h5 className="text-white text-xl font-light group-hover:text-red-600 transition-colors duration-300">
                      {achievement.title}
                    </h5>
                    <motion.div 
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600"
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  
                  {/* Description */}
                  <p className="text-white/70 text-base leading-relaxed tracking-wide font-light">
                    {achievement.description}
                  </p>

                  {/* Corner accents */}
                  <motion.div 
                    className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/20"
                    whileHover={{ 
                      borderColor: "#dc2626",
                      width: "100%",
                      height: "100%",
                      transition: { duration: 0.4 }
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Performance Highlights - New Design */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          variants={slideUpVariants}
          className="text-center mt-20 pt-16 border-t border-white/10"
        >
          <h4 className="text-3xl font-light text-white mb-12 tracking-wide">
            STAGE <span className="text-red-600">EXPERIENCE</span>
          </h4>
          
          {/* Masonry-style grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 max-w-6xl mx-auto space-y-4">
            {[
              { event: "Divine (Gully Gang)", venue: "UB City, Bangalore 2021", highlight: true },
              { event: "Seedhe Maut ₹ Tour", venue: "GYLT, Bangalore 2021", highlight: true },
              { event: "Red Bull BC One", venue: "Byg Brewski, Bangalore 2018", highlight: true },
              { event: "Ayushmaan Khurana", venue: "Sunday Soul Sante, Bangalore 2017" },
              { event: "Chris Gayle", venue: "Virginia Mall, Bangalore 2017" },
              { event: "Red Bull Spotlight", venue: "MX Player Finale 2020", highlight: true },
              { event: "Rock On Festival", venue: "Forum Mall, Bangalore 2017" },
              { event: "Kerala Rotary Club", venue: "Wayanad, 2016" }
            ].map((performance, index) => (
              <motion.div
                key={performance.event}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                variants={scaleVariants}
                className={`
                  break-inside-avoid p-4 bg-black border-2 rounded-lg
                  transition-all duration-300 group
                  ${performance.highlight 
                    ? 'border-red-600 bg-red-600/5' 
                    : 'border-white/10 hover:border-red-600'
                  }
                `}
                whileHover={{ 
                  scale: 1.02,
                  rotate: performance.highlight ? 0 : 1,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="text-white text-base font-light mb-1 group-hover:text-red-600 transition-colors duration-300">
                  {performance.event}
                </div>
                <div className="text-white/70 text-xs tracking-wide font-light">
                  {performance.venue}
                </div>
                
                {/* Pulse animation for highlighted items */}
                {performance.highlight && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}