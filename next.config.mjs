/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  images: { unoptimized: true },
  basePath,
  // Set STATIC_EXPORT=1 to build a plain static site into ./out (used for GitHub Pages)
  ...(process.env.STATIC_EXPORT ? { output: "export", trailingSlash: true } : {}),
};
export default nextConfig;
