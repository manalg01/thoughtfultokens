/** @type {import('next').NextConfig} */
const path = require('path');
const nextConfig = {
  images: { remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] },
  async redirects() {
    return [{ source: '/gallery/mementos-and-trophies', destination: '/gallery/mementos', permanent: true },
      { source: '/testimonials/share', destination: '/testimonials#share', permanent: true }];
  },
  webpack(config) {
    config.resolve.alias['@'] = path.resolve(__dirname);
    return config;
  }
};
module.exports = nextConfig;
