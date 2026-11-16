import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The gated brochure lives in private/ (not public/). It is read from disk by this route,
  // so make sure the file is included when the site is deployed.
  outputFileTracingIncludes: {
    "/api/brochure": ["./private/*.pdf"],
  },
};

export default nextConfig;
