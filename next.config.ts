import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  transpilePackages: ["three", "@react-three/drei", "@react-three/fiber"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
