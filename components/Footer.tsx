'use client';

import { useState, useEffect } from 'react';
import { FaInstagram, FaSpotify, FaYoutube, FaSoundcloud } from 'react-icons/fa';
import { Mail, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const [time, setTime] = useState('');
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata',
      };
      const timeString = now.toLocaleTimeString('en-US', options);
      setTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate newsletter subscription
    if (email) {
      setSubscribeStatus('success');
      setEmail('');
      setTimeout(() => setSubscribeStatus('idle'), 3000);
    }
  };

  const socialLinks = [
    { name: 'Instagram', url: 'https://instagram.com/loudsilence', icon: FaInstagram },
    { name: 'Spotify', url: 'https://open.spotify.com/artist/26rZ2t2d3TOLm1kE4E4z6a', icon: FaSpotify },
    { name: 'YouTube', url: 'https://youtube.com/loudsilence', icon: FaYoutube },
    { name: 'SoundCloud', url: 'https://soundcloud.com/loudsilenceband', icon: FaSoundcloud },
  ];

  const quickLinks = [
    { name: 'Music', href: '#music' },
    { name: 'Shows', href: '#shows' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-black border-t border-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand Column */}
          <div>
            <div className="text-2xl font-bold font-oswald mb-3">
              <span className="text-white">LOUD</span>
              <span className="text-red-600">SILENCE</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              &quot;Life is a freestyle.&quot;
            </p>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              <Clock className="w-4 h-4" />
              <span className="font-mono">{time}</span>
              <span className="text-xs">IST</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>Bangalore, India</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navigate
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-red-600 transition-colors duration-300 text-sm group inline-flex items-center"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Get in Touch
            </h3>
            <div className="space-y-3">
              <a
                href="mailto:hhaa.hehe.haha@gmail.com"
                className="text-gray-400 hover:text-red-600 transition-colors duration-300 text-sm flex items-center gap-2 group"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                <span className="break-all">hhaa.hehe.haha@gmail.com</span>
              </a>
              <p className="text-gray-500 text-xs mt-4">
                Available for collaborations, bookings, and projects.
              </p>
            </div>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Stay Updated
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest updates on new releases and shows.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-2 text-sm rounded focus:outline-none focus:border-red-600 transition-colors duration-300"
                required
              />
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm rounded font-medium transition-colors duration-300"
              >
                Subscribe
              </button>
              {subscribeStatus === 'success' && (
                <p className="text-green-500 text-xs">Thanks for subscribing!</p>
              )}
            </form>
          </div>
        </motion.div>

        {/* Social Media Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-6">
              {socialLinks.map((platform) => {
                const Icon = platform.icon;
                return (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-red-600 transition-all duration-300 transform hover:scale-110"
                    aria-label={platform.name}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
            <div className="flex gap-6 text-xs text-gray-500">
              <a href="#" className="hover:text-gray-300 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Loud Silence. All rights reserved. Designed & Developed with ❤️ in Bangalore.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}