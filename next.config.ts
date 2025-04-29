import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'scontent.fpnq9-1.fna.fbcdn.net', // Added for IIIT Pune logo from Facebook CDN
        port: '',
        pathname: '/**',
      },
    ],
  },
   // Suppress experimental warning for 'reactCompiler' - not needed for basic app
   // experimental: {
   //   reactCompiler: true, // Enable React Compiler (optional, might cause issues)
   // },
};

export default nextConfig;
