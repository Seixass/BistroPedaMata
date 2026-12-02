import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Permite gerar um build separado (ex.: demo) sem mexer no .next do servidor de desenvolvimento.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
};

export default nextConfig;
