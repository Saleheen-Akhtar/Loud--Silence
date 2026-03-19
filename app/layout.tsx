import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';
import ClientLayout from '../components/ClientLayout';

const siteUrl = (() => {
  const fallback = 'http://localhost:4000';
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) {
    if (process.env.NODE_ENV === 'production') {
      return 'https://loudsilence.vercel.app';
    }
    return fallback;
  }

  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withScheme);
    return url.origin;
  } catch {
    if (process.env.NODE_ENV === 'production') {
      return 'https://loudsilence.vercel.app';
    }
    return fallback;
  }
})();

const siteName = 'LOUD SILENCE';
const defaultTitle = 'LOUD SILENCE - Life is a free style';
const defaultDescription = 'Official portfolio of Loud Silence - Hip-hop artist, multilingual freestyler, and trap-metal visionary.';
const ogImage = '/Loud_silence.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'LOUD SILENCE artist portrait',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

const artistStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MusicGroup',
      '@id': `${siteUrl}/#artist`,
      name: siteName,
      description: defaultDescription,
      image: `${siteUrl}${ogImage}`,
      genre: ['Hip-hop', 'Trap metal'],
      url: siteUrl,
      sameAs: [
        'https://open.spotify.com/artist/7rpgKYrHf6PqwG0ancMOVl?si=mtLufC8NRk6gr2vtBx0_Vw',
        'https://www.instagram.com/thereal_loudsilence/',
        'https://www.youtube.com/@loudsilencebangalore',
        'https://on.soundcloud.com/bpyR8FtzB6Qa05LBDK',
      ],
      areaServed: 'Worldwide',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profile`,
      url: siteUrl,
      name: `${siteName} Official Website`,
      mainEntity: {
        '@id': `${siteUrl}/#artist`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-inter">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(artistStructuredData) }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
