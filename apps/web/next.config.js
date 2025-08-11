/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  transpilePackages: ['@clipforge/ui', '@clipforge/core', '@clipforge/mcp-clients'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.cloudinary.com',
      },
    ],
  },
}

module.exports = nextConfig