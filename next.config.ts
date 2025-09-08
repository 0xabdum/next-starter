import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', '*.dev-kjt.id'],
  reactStrictMode: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
