import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The build writes plain files to out/: no server at request time
  output: "export",
  // No image optimizer in a static export; docs/images.md covers what replaces it
  images: { unoptimized: true },
  // One root layout per language, so the 404 needs global-not-found
  experimental: { globalNotFound: true },
};

export default nextConfig;
