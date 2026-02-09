/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@irregular-medusa/ui", "@irregular-medusa/types"],
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
};

export default nextConfig;
