import type { NextConfig } from 'next';

/**
 * Static export: `next build` writes plain HTML, CSS and JS to `out/`, which Netlify serves
 * from its CDN with no server at all. That is what makes the site fast and cheap to host.
 */
const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
