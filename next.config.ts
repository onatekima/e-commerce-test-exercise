import type { NextConfig } from "next";

// Error hints for mistype config options
/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  /* config options here */
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
