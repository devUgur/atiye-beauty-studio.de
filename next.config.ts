import type { NextConfig } from "next";

// A static export: every page is HTML at build time, served as Worker assets. No server code runs.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
