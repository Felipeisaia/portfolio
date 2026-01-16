/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co', // Liberando o domínio do placeholder
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;