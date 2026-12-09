import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async redirects() {
    return [
      // Youth duplicates merged into one profile per athlete
      { source: '/team/wilson-whitley-youth', destination: '/team/wilson-whitley', permanent: true },
      { source: '/team/zoe-schiffer-youth', destination: '/team/zoe-schiffer', permanent: true },
      // Short link for posters/QR codes. Temporary so it can point at next season's page later
      { source: '/cup', destination: '/events/drytooling-cup-2027', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        source: '/((?!studio).*)',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig