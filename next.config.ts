import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // @ts-ignore - Nécessaire selon ta version de types Next
    allowedDevOrigins: ["192.168.1.13", "localhost:3000"]
  }
};

export default nextConfig;
