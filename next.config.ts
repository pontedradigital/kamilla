import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NEXT_DIST permite gerar o build de conferência sem atrapalhar o servidor de desenvolvimento.
  distDir: process.env.NEXT_DIST || ".next",
};

export default nextConfig;
