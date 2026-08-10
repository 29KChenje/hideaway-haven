/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  reactStrictMode: true,
  // Note: `appDir` is now the default in recent Next.js versions.
  // Removed deprecated/unsupported experimental flags to avoid warnings.
  images: {
    domains: ["images.unsplash.com", "firebasestorage.googleapis.com"],
    formats: ["image/avif", "image/webp"]
  }
};
export default nextConfig;
