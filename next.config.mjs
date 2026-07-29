/** @type {import('next').NextConfig} */
const nextConfig = {

typescript: {
    // Completely skips type checking during next build
    ignoreBuildErrors: true,
  },

    
images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'b8j5gvhvd1.ufs.sh',
      },
    ],
  },
 outputFileTracingIncludes: {
    '/api/**/*': ['./node_modules/.prisma/client/**/*'],
    '/*': ['./node_modules/.prisma/client/**/*'],
  },
};

export default nextConfig;

