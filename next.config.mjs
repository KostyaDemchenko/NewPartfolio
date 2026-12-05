const SANITY_IMAGES = `https://cdn.sanity.io/images/${process.env.SANITY_PROJECT_ID || "b8kuna3f"}/${process.env.SANITY_DATASET || "production"}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Project covers are served from our own origin. The ASCII reveal reads image
  // pixels from a canvas, and cdn.sanity.io sends no CORS headers for this site.
  async rewrites() {
    return [{ source: "/cms-images/:path*", destination: `${SANITY_IMAGES}/:path*` }];
  },
};

export default nextConfig;
