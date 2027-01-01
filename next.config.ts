import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "emeka-studio.vercel.app" }],
        destination: "https://getfieldward.com/",
        permanent: true,
      },
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "emeka-studio.vercel.app" }],
        destination: "https://getfieldward.com/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
