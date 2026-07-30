import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  // Permit the intentionally hostile sibling origin to reach Route Handlers
  // during the local CSRF demonstration. This option only affects `next dev`.
  allowedDevOrigins: ["next.app.localhost", "evil.app.localhost"],
  turbopack: {
    root: path.join(__dirname, ".."),
  }
};

export default nextConfig;
