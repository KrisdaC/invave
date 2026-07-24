import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    // Admin-uploaded images live under public/uploads and can appear at any
    // time after the server has started. Next's production server doesn't
    // reliably re-check public/ for brand-new files without a restart, and
    // the image optimizer (/_next/image) inherits that same staleness —
    // so skip optimization entirely and serve uploads as plain static files
    // (via Nginx directly, bypassing Node) instead.
    unoptimized: true,
  },
};

export default nextConfig;
