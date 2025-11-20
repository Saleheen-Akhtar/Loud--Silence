import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-white/10 pt-20 pb-10 text-white relative overflow-hidden">

      {/* Giant Background Text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03]">
        <h1 className="text-[20vw] font-bold font-oswald leading-none whitespace-nowrap text-white">
          LOUD SILENCE
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">

          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block mb-8">
              <div className="text-3xl font-bold font-oswald tracking-tighter">
                <span className="text-white">LOUD</span>
                <span className="text-red-600">SILENCE</span>
              </div>
            </Link>
            <p className="text-xl md:text-2xl text-gray-300 font-light leading-normal mb-8 max-w-md">
              Redefining the boundaries of heavy music.
              Based in Bangalore, heard worldwide.
            </p>
            <a
              href="mailto:contact@loudsilence.com"
              className="inline-flex items-center gap-2 text-lg border-b border-white/30 pb-1 hover:text-red-600 hover:border-red-600 transition-all duration-300"
            >
              contact@loudsilence.com
            </a>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-8">Sitemap</h3>
            <ul className="space-y-4">
              {['Home', 'Music', 'Shows', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-lg hover:text-red-600 hover:pl-2 transition-all duration-300 flex items-center gap-2 group"
                  >
                    {item}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-8">Connect</h3>
            <ul className="space-y-4">
               {[
                { name: 'Instagram', url: 'https://instagram.com/loudsilence' },
                { name: 'Spotify', url: 'https://open.spotify.com/artist/26rZ2t2d3TOLm1kE4E4z6a' },
                { name: 'YouTube', url: 'https://youtube.com/loudsilence' },
                { name: 'SoundCloud', url: 'https://soundcloud.com/loudsilenceband' }
              ].map((platform) => (
                <li key={platform.name}>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg hover:text-red-600 hover:pl-2 transition-all duration-300 block"
                  >
                    {platform.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-white/10 pt-12 mb-20">
           <div className="flex flex-col md:flex-row items-center justify-between gap-8">
             <h2 className="text-4xl md:text-6xl font-oswald font-bold uppercase">
               Ready to <span className="text-red-600">Rage?</span>
             </h2>
             <Link href="/contact">
               <button className="px-10 py-5 bg-white text-black text-lg font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors duration-300">
                 Book a Show
               </button>
             </Link>
           </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 border-t border-white/5 pt-8">
          <p>© {currentYear} Loud Silence. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
