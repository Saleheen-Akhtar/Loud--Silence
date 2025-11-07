'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const performances = [
  {
    id: 1,
    image: "/Loud_silence.jpg",
    title: "Red Bull Spotlight 2020",
    description: "5-language freestyle finale - Runner Up",
    date: "Nov 2020",
    venue: "Bangalore",
    status: "featured",
    attendance: "10,000+",
    highlights: ["Multilingual freestyle", "Runner-up finish", "National broadcast"]
  },
  {
    id: 2,
    image: "/Loud_silence.jpg",
    title: "Opening for Divine",
    description: "UB City, Bangalore 2021 - Gully Gang",
    date: "Mar 2021",
    venue: "UB City, Bangalore",
    status: "popular",
    attendance: "5,000+",
    highlights: ["Main stage performance", "Gully Gang collaboration", "Sold-out show"]
  },
  {
    id: 3,
    image: "/Loud_silence.jpg",
    title: "With Seedhe Maut",
    description: "₹ Tour, GYLT Bangalore - Opening Act",
    date: "Aug 2021",
    venue: "GYLT, Bangalore",
    status: "recent",
    attendance: "3,500+",
    highlights: ["Opening act", "₹ Tour highlight", "Critical acclaim"]
  },
  {
    id: 4,
    image: "/Loud_silence.jpg",
    title: "NH7 Weekender",
    description: "Main Stage Performance - Pune Edition",
    date: "Dec 2021",
    venue: "Pune",
    status: "none",
    attendance: "15,000+",
    highlights: ["Main stage headline", "Crowd favorite", "Extended set"]
  },
  {
    id: 5,
    image: "/Loud_silence.jpg",
    title: "Vh1 Supersonic",
    description: "Collaboration with International Artists",
    date: "Feb 2022",
    venue: "Goa",
    status: "none",
    attendance: "8,000+",
    highlights: ["International collaboration", "Electronic fusion", "Beach stage performance"]
  },
  {
    id: 6,
    image: "/Loud_silence.jpg",
    title: "Mumbai Hip-Hop Festival",
    description: "Headline Act - Battle Royale",
    date: "May 2022",
    venue: "Mumbai",
    status: "none",
    attendance: "12,000+",
    highlights: ["Headline performance", "Battle royale winner", "National TV coverage"]
  }
];

export default function PerformanceGrid() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedPerformance, setSelectedPerformance] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  // Auto-advance slider every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % 2);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToPrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % 2);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const togglePerformanceDetails = (id: number) => {
    setSelectedPerformance(selectedPerformance === id ? null : id);
  };

  // Animation variants for slider
  const slideVariants = {
    hiddenRight: {
      x: "100%",
      opacity: 0,
    },
    hiddenLeft: {
      x: "-100%",
      opacity: 0,
    },
    visible: {
      x: "0",
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-black" id="shows">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-20 text-center font-oswald"
        >
          STAGE <span className="text-red-600">EXPERIENCE</span>
        </motion.h2>
        
        {/* Horizontal Slider Container */}
        <div className="relative h-[500px] overflow-hidden rounded-xl">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              key={currentIndex}
              variants={slideVariants}
              initial={direction === 1 ? "hiddenRight" : "hiddenLeft"}
              animate="visible"
              exit="exit"
              className="w-full h-full"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
                {performances.map((performance, index) => {
                  // Show first 3 on slide 0, next 3 on slide 1
                  if (currentIndex === 0 && index < 3) {
                    return (
                      <div 
                        key={performance.id}
                        className="group relative overflow-hidden bg-black border border-white/10 rounded-lg flex flex-col"
                        onMouseEnter={() => setHoveredId(performance.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        {/* Image Container */}
                        <div className="relative h-48 overflow-hidden">
                          <motion.img
                            src={performance.image || "/Loud_silence.jpg"}
                            alt={performance.title}
                            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                            animate={{ 
                              scale: hoveredId === performance.id ? 1.1 : 1,
                              filter: hoveredId === performance.id ? "grayscale(0%)" : "grayscale(100%)"
                            }}
                          />
                          
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                          
                          {/* Status Badge - Only for first 3 cards */}
                          {index < 3 && (
                            <div className={`absolute top-3 right-3 px-2 py-1 text-xs font-bold rounded-full ${
                              performance.status === 'featured' 
                                ? 'bg-red-600 text-white' 
                                : performance.status === 'popular' 
                                ? 'bg-yellow-600 text-black' 
                                : performance.status === 'recent' 
                                ? 'bg-gray-600 text-white' 
                                : 'hidden'
                            }`}>
                              {performance.status === 'featured' ? 'FEATURED' : 
                               performance.status === 'popular' ? 'POPULAR' : 
                               performance.status === 'recent' ? 'RECENT' : ''}
                            </div>
                          )}
                          
                          {/* Date */}
                          <div className="absolute bottom-3 left-3 text-white font-oswald">
                            <p className="text-xs">{performance.date}</p>
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="p-4 flex-grow flex flex-col">
                          <h3 className="text-lg font-bold mb-1 font-oswald text-white group-hover:text-red-600 transition-colors duration-300">
                            {performance.title}
                          </h3>
                          <p className="text-gray-400 text-sm mb-2">
                            {performance.venue}
                          </p>
                          <p className="text-gray-300 text-xs mb-3 flex-grow">
                            {performance.description}
                          </p>
                          
                          {/* Attendance */}
                          <div className="flex items-center text-gray-500 text-xs mb-3">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span>{performance.attendance} attendees</span>
                          </div>
                          
                          {/* Expandable Details */}
                          <motion.div 
                            className="overflow-hidden mb-3"
                            initial={false}
                            animate={{ height: selectedPerformance === performance.id ? 'auto' : 0 }}
                          >
                            <div className="border-t border-white/10 pt-2">
                              <h4 className="text-white font-oswald text-xs mb-1">HIGHLIGHTS</h4>
                              <ul className="space-y-1">
                                {performance.highlights.map((highlight, idx) => (
                                  <li key={idx} className="text-gray-400 text-xs flex items-start">
                                    <svg className="w-3 h-3 text-red-600 mt-0.5 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {highlight}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                          
                          {/* Toggle Button */}
                          <button 
                            onClick={() => togglePerformanceDetails(performance.id)}
                            className="text-red-600 text-xs font-bold tracking-widest uppercase flex items-center"
                          >
                            {selectedPerformance === performance.id ? 'SHOW LESS' : 'SHOW MORE'}
                            <svg 
                              className={`w-3 h-3 ml-1 transition-transform duration-300 ${selectedPerformance === performance.id ? 'rotate-180' : ''}`} 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24" 
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    );
                  } else if (currentIndex === 1 && index >= 3) {
                    return (
                      <div 
                        key={performance.id}
                        className="group relative overflow-hidden bg-black border border-white/10 rounded-lg flex flex-col"
                        onMouseEnter={() => setHoveredId(performance.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        {/* Image Container */}
                        <div className="relative h-48 overflow-hidden">
                          <motion.img
                            src={performance.image || "/Loud_silence.jpg"}
                            alt={performance.title}
                            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                            animate={{ 
                              scale: hoveredId === performance.id ? 1.1 : 1,
                              filter: hoveredId === performance.id ? "grayscale(0%)" : "grayscale(100%)"
                            }}
                          />
                          
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                          
                          {/* Date */}
                          <div className="absolute bottom-3 left-3 text-white font-oswald">
                            <p className="text-xs">{performance.date}</p>
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="p-4 flex-grow flex flex-col">
                          <h3 className="text-lg font-bold mb-1 font-oswald text-white group-hover:text-red-600 transition-colors duration-300">
                            {performance.title}
                          </h3>
                          <p className="text-gray-400 text-sm mb-2">
                            {performance.venue}
                          </p>
                          <p className="text-gray-300 text-xs mb-3 flex-grow">
                            {performance.description}
                          </p>
                          
                          {/* Attendance */}
                          <div className="flex items-center text-gray-500 text-xs mb-3">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span>{performance.attendance} attendees</span>
                          </div>
                          
                          {/* Expandable Details */}
                          <motion.div 
                            className="overflow-hidden mb-3"
                            initial={false}
                            animate={{ height: selectedPerformance === performance.id ? 'auto' : 0 }}
                          >
                            <div className="border-t border-white/10 pt-2">
                              <h4 className="text-white font-oswald text-xs mb-1">HIGHLIGHTS</h4>
                              <ul className="space-y-1">
                                {performance.highlights.map((highlight, idx) => (
                                  <li key={idx} className="text-gray-400 text-xs flex items-start">
                                    <svg className="w-3 h-3 text-red-600 mt-0.5 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {highlight}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                          
                          {/* Toggle Button */}
                          <button 
                            onClick={() => togglePerformanceDetails(performance.id)}
                            className="text-red-600 text-xs font-bold tracking-widest uppercase flex items-center"
                          >
                            {selectedPerformance === performance.id ? 'SHOW LESS' : 'SHOW MORE'}
                            <svg 
                              className={`w-3 h-3 ml-1 transition-transform duration-300 ${selectedPerformance === performance.id ? 'rotate-180' : ''}`} 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24" 
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </motion.div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            onClick={goToPrev}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-all duration-300"
            aria-label="Previous performances"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-all duration-300"
            aria-label="Next performances"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          {/* Dot Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {[0, 1].map((index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-red-600 scale-125' : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to performance set ${index + 1}`}
              />
            ))}
          </div>
        </div>
        
        {/* Performance Counter */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          {currentIndex + 1} of 2 sets
        </div>
      </div>
    </section>
  );
}