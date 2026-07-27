import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  allowedDevOrigins: ["next.app.localhost"],
  turbopack: {
    root: path.join(__dirname, ".."),
  }
};

export default nextConfig;
