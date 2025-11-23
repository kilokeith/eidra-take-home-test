import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  // remote image loading
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "work-test-web-2024-eze6j4scpq-lz.a.run.app",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
