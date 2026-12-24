import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Conversion automatique en AVIF / WebP selon le navigateur
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
