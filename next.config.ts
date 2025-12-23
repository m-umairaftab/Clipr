import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // "Allow All Domains"
      },
    ],
  },
};

export default nextConfig;
