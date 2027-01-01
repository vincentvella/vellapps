import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Screenshots uploaded to the board, and older ones on vincevella.com.
    remotePatterns: [
      new URL("https://inbox.vellapps.com/images/**"),
      new URL("https://www.vincevella.com/images/**"),
    ],
  },
};

export default nextConfig;
