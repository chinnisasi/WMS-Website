import type { NextConfig } from 'next';

// A fully static site: `bun run build` writes plain HTML/CSS/JS to out/, which
// any static host (S3 + CloudFront, Netlify, GitHub Pages, nginx) can serve.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
