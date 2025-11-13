/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'jsonplaceholder.typicode.com',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;