/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.gcuh-cms.cloud",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
