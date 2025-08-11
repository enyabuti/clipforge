/** @type {import('next').NextConfig} */
const nextConfig = {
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