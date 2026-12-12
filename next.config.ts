import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served at pharrgo.com/work/legacy (pharrgo.com proxies the path here).
  // Keep in sync with BASE_PATH in lib/site.ts.
  basePath: "/work/legacy",
  reactStrictMode: true,
  async redirects() {
    // The bare deployment root has nothing on it now; send it to the app.
    return [{ source: "/", destination: "/work/legacy", basePath: false, permanent: false }];
  },
  experimental: {
    serverActions: {
      // Memorial gallery uploads travel as downscaled data URLs.
      bodySizeLimit: "4mb",
      // Requests arrive through the pharrgo.com proxy, so its origin differs
      // from this deployment's host; allow it for Server Actions.
      allowedOrigins: ["pharrgo.com", "www.pharrgo.com"],
    },
  },
};

export default nextConfig;
