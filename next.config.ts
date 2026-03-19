import type { NextConfig } from 'next';

const isCspReportOnly = process.env.CSP_REPORT_ONLY !== 'false';

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.youtube.com https://www.googletagmanager.com https://www.google.com https://www.gstatic.com https://open.spotify.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://i.scdn.co",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google.com https://www.gstatic.com https://open.spotify.com https://api.spotify.com",
  "media-src 'self' blob: https://p.scdn.co",
  "frame-src 'self' https://open.spotify.com https://www.youtube.com https://www.google.com",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join('; ');

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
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
    value: 'camera=(), microphone=(), geolocation=(), autoplay=(self), fullscreen=(self)',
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
