/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Docker image copies only a self-contained build
  output: process.env.STANDALONE ? 'standalone' : undefined,
}

export default nextConfig
