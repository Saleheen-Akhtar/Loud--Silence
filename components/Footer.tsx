export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="text-2xl font-bold font-oswald">
              <span className="text-white">LOUD</span>
              <span className="text-red-600">SILENCE</span>
            </div>
            <p className="text-gray-400 text-sm mt-2">
              &quot;Life is a freestyle.&quot;
            </p>
          </div>
          
          <div className="flex space-x-6">
            {[
              { name: 'Instagram', url: 'https://instagram.com/loudsilence' },
              { name: 'Spotify', url: 'https://open.spotify.com/artist/26rZ2t2d3TOLm1kE4E4z6a' },
              { name: 'YouTube', url: 'https://youtube.com/loudsilence' },
              { name: 'SoundCloud', url: 'https://soundcloud.com/loudsilenceband' }
            ].map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-600 transition-colors duration-300"
              >
                {platform.name}
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Loud Silence. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}