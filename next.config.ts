import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // allowing all the image urls 
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**"  // Allow images from any HTTPS source
      }
    ]
  }
};

export default nextConfig;
