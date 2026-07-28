/** @type {import('next').NextConfig} */
const nextConfig = {

  typescript: {
    // Completely skips type checking during next build
    ignoreBuildErrors: true,
  },
  eslint: {
    // Skips eslint during next build
    ignoreDuringBuilds: true,
  },


images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'b8j5gvhvd1.ufs.sh',
      },
    ],
  },
 
};

export default nextConfig;

