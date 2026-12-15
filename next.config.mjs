/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // Relative asset paths only for the single-folder preview build (ARTIFACT=1); Vercel uses the default.
  assetPrefix: process.env.ARTIFACT === "1" ? "./" : undefined,
};

export default nextConfig;
