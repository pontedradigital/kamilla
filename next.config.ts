import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NEXT_DIST permite gerar o build de conferência sem atrapalhar o servidor de desenvolvimento.
  distDir: process.env.NEXT_DIST || ".next",
  // As imagens já saem otimizadas em WebP qualidade 92 (public/work, public/img).
  // Sem isto o Next comprimia cada uma de novo (qualidade 75) e elas ficavam borradas.
  images: { unoptimized: true },
};

export default nextConfig;
