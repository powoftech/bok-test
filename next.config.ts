import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: "/api/proxy/search",
        destination: "https://learning.oreilly.com/api/v2/search/", // Proxy to Backend
      },
    ]
  },
}

export default nextConfig
