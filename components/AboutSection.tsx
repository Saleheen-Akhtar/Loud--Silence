'use client';

import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { useRef } from 'react';
import StaggeredReveal from './StaggeredReveal';
import { Trophy, Mic, Award, GitBranch, Users, Star } from 'lucide-react';

const newAccolades = [
  {
    icon: "trophy",
    title: "Founder of Indian Rap League",
    description: "One of the earliest online platforms connecting lyricists and emcees across the globe to battle, learn, and grow together."
  },
  {
    icon: "microphone",
    title: "Major Stage Presence",
    description: "Opened for Ayushmann Khurrana, Chris Gayle, Divine, Seedhe Maut, and performed with Gully Gang."
  },
  {
    icon: "award",
    title: "Red Bull Spotlight Winner",
    description: "Earned sponsorship to produce his own album and won the Oho Scene Change competition hosted by Raftaar."
  },
  {
    icon: "tour",
    title: "Royal Stag Tour",
    description: "Toured five cities for three consecutive years, opening for Raftaar, Nikita Gandhi, Badshah, and Armaan Malik."
  },
  {
    icon: "community",
    title: "The Umbrella Project",
    description: "Founded a community initiative using freestyle sessions to raise relief funds during times of need."
  },
  {
    icon: "judge",
    title: "Respected Adjudicator",
    description: "Judged numerous rap battles and events, and collaborated with talented artists worldwide."
  }
];

const bioParagraphs = [
  "Born and raised in the raw, unfiltered lanes of Cottonpet, Bangalore, Shubhankar Das is a lyricist and emcee who carries the spirit of struggle, survival, and self-belief in every verse. Growing up as a bright yet misunderstood kid, he saw beyond the standards set by society — shaping his own vision of truth through words and rhythm.",
  "Coming from a Bengali family in a city that often reminded him he didn’t belong, Shubhankar faced rejection early. The hate he and his family endured didn’t break him — it fueled him. Instead of fighting back with rage, he chose mastery: learning the very language he was shunned for until it became one of his strongest weapons.",
  "From working restaurant shifts to hustling on the streets, every experience carved his voice — a voice that speaks for the unheard and questions the accepted. At 20, he found his escape and expression in writing, filling rhyme books with stories of pain, growth, and rebellion.",
  "Known as Mc Zombii in his early rapping days, for over half a decade, his journey moved from street cyphers and mall performances to opening for celebrities. When the pandemic reshaped the world, it also reshaped him. The rage and rebellion that once fueled his art evolved into reflection and wisdom. Shedding his old name, he emerged as Loud Silence — a symbol of growth, maturity, and truth.",
  "This is a story of realness, resilience, trauma, strength, and transformation. A writer carved out of dirt, now turning pain into poetry and silence into sound."
];

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  // Variants for animation
  const slideUpVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section ref={containerRef} className="relative py-32 bg-black overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url(/Loud_silence.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y,
        }}
      />
      <div className="absolute inset-0 bg-black/80 z-10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={slideUpVariants}
          className="text-center mb-20"
        >
          <StaggeredReveal
            text="THE STORY OF LOUD SILENCE"
            className="text-4xl md:text-6xl font-light tracking-tight mb-6"
          />
          <p className="text-xl text-white/70 max-w-3xl mx-auto tracking-wide font-light">
            A writer carved out of dirt, turning pain into poetry.
          </p>
        </motion.div>

        {/* Bio Section */}
        <div className="max-w-4xl mx-auto text-left mb-24 space-y-8">
          {bioParagraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              className="text-lg md:text-xl text-white/80 leading-relaxed tracking-wide font-light"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideUpVariants}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Accolades Section */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={slideUpVariants}
        >
          <h3 className="text-4xl md:text-5xl font-light tracking-tight mb-16 text-white">
            Accolades & <span className="text-red-600">Achievements</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newAccolades.map((accolade, index) => (
              <motion.div
                key={index}
                className="bg-black/50 border border-white/10 rounded-xl p-6 text-left flex flex-col items-start hover:border-red-600 transition-all duration-300"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUpVariants}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <div className="bg-red-600/10 text-red-500 p-3 rounded-full mb-4">
                  {accolade.icon === "trophy" && <Trophy size={24} />}
                  {accolade.icon === "microphone" && <Mic size={24} />}
                  {accolade.icon === "award" && <Award size={24} />}
                  {accolade.icon === "tour" && <GitBranch size={24} />}
                  {accolade.icon === "community" && <Users size={24} />}
                  {accolade.icon === "judge" && <Star size={24} />}
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">{accolade.title}</h4>
                <p className="text-white/60 leading-relaxed">{accolade.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
