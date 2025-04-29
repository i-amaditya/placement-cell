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
    ],
  },
   // Suppress experimental warning for 'reactCompiler' - not needed for basic app
   // experimental: {
   //   reactCompiler: true, // Enable React Compiler (optional, might cause issues)
   // },
};

export default nextConfig;
