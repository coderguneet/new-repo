import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Mongoose uses some Node.js APIs that need to be excluded from the client bundle
  serverExternalPackages: ['mongoose'],
};

export default nextConfig;
