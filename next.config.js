/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  reactStrictMode: true,
  compress: true,
};

module.exports = nextConfig;
