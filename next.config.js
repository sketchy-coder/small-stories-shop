/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // ✅ Allow production builds even with TS errors
    ignoreBuildErrors: true,
  },
  eslint: {
    // ✅ Allow production builds even with ESLint errors
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
