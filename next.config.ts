import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Screenshots uploaded to the board, and older ones on vincevella.com.
    remotePatterns: [
      new URL("https://inbox.vellapps.com/images/**"),
      new URL("https://www.vincevella.com/images/**"),
    ],
  },
  async rewrites() {
    return [
      {
        source: "/_/u.js",
        destination: "https://umami.vellapps.dev/script.js",
      },
      {
        source: "/_/u/api/send",
        destination: "https://umami.vellapps.dev/api/send",
      },
    ];
  },
};

export default nextConfig;
