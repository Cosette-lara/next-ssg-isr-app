import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'rickandmortyapi.com',
        pathname: '/api/character/**',
      },
      {
        protocol: 'https',
        hostname: '**.png',
      },
    ],
  },

};

export default nextConfig;
