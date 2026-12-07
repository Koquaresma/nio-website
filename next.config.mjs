/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // Set STATIC_EXPORT=1 to build a plain static site into ./out
  ...(process.env.STATIC_EXPORT ? { output: "export", trailingSlash: true } : {}),
};
export default nextConfig;
