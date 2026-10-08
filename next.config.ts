import type { NextConfig } from 'next';

const isCspReportOnly = process.env.CSP_REPORT_ONLY !== 'false';

const isProduction = process.env.NODE_ENV === 'production';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || '';
const isHttpsSiteUrl = siteUrl.startsWith('https://');
const shouldUpgradeInsecureRequests = isProduction && isHttpsSiteUrl;

const cspDirectives = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${!isProduction ? " 'unsafe-eval'" : ''} https://www.youtube.com https://www.googletagmanager.com https://www.google.com https://www.gstatic.com https://open.spotify.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://images.unsplash.com https://i.scdn.co https://i.ytimg.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://www.google.com https://www.gstatic.com https://open.spotify.com https://api.spotify.com",
  "media-src 'self' blob: https://p.scdn.co",
  "frame-src 'self' https://open.spotify.com https://www.youtube.com https://www.google.com",
  "worker-src 'self' blob:",
];

if (shouldUpgradeInsecureRequests) {
  cspDirectives.push('upgrade-insecure-requests');
}


const contentSecurityPolicy = cspDirectives.join('; ');

const securityHeaders = [
  ...(isProduction
    ? [
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000',
        },
      ]
    : []),
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value:
      'camera=(), microphone=(), geolocation=(), autoplay=(self "https://open.spotify.com" "https://www.youtube.com"), fullscreen=(self "https://open.spotify.com" "https://www.youtube.com")',
  },
  {
    key: isCspReportOnly ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy',
    value: contentSecurityPolicy,
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
