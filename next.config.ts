import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /**
   * Optional output folder override so a production build can be verified
   * beside a running dev server (NEXT_DIST_DIR=.next-build npm run build).
   * Defaults to the standard `.next`.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",
  /** Keep the design-preview viewport free of the floating dev-tools badge. */
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    /** Quality levels allowed on <Image> (next/image requires this in Next 16). */
    qualities: [75, 85, 90],
  },
};

export default nextConfig;
