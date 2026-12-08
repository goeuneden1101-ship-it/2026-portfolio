import type { NextConfig } from "next";

// A static export: `npm run build` writes plain HTML, CSS, JS and media to out/,
// which any web host can serve (Vercel, Netlify, or an FTP web host).
const nextConfig: NextConfig = {
  output: "export",
  // /en/ is written as /en/index.html, which every web server finds
  trailingSlash: true,
  // Images are already exported at full quality; served as they are
  images: { unoptimized: true },
};

export default nextConfig;
