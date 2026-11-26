import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 75],
    remotePatterns: [
      // Picsum seeds are layout placeholders only. Every <Image> using picsum
      // carries a comment naming the real shot that replaces it before launch.
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
