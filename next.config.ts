import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers";

/** HTML/docs: always revalidate so deploys show without a hard refresh. */
const htmlCacheHeaders = [
  {
    key: "Cache-Control",
    value: "public, max-age=0, must-revalidate",
  },
  {
    key: "CDN-Cache-Control",
    value: "max-age=0, must-revalidate",
  },
  {
    key: "Vercel-CDN-Cache-Control",
    value: "max-age=0, must-revalidate",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  experimental: {
    serverActions: {
      // CVs (max 3.5 MB) are uploaded through a server action and inspected there.
      // Vercel functions accept ~4.5 MB bodies; 4 MB leaves room for multipart overhead.
      bodySizeLimit: "4mb",
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // City pages had no search impressions; merged into their country page.
    return [
      { source: "/qa-services-new-york", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-san-francisco", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-austin", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-seattle", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-chicago", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-los-angeles", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-boston", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-dallas", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-denver", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-miami", destination: "/qa-services-usa", permanent: true },
      { source: "/qa-services-toronto", destination: "/qa-services-canada", permanent: true },
      { source: "/qa-services-vancouver", destination: "/qa-services-canada", permanent: true },
      { source: "/qa-services-london", destination: "/qa-services-uk", permanent: true },
      { source: "/qa-services-manchester", destination: "/qa-services-uk", permanent: true },
      { source: "/qa-services-sydney", destination: "/qa-services-australia", permanent: true },
      { source: "/qa-services-melbourne", destination: "/qa-services-australia", permanent: true },
      { source: "/qa-services-berlin", destination: "/qa-services-germany", permanent: true },
      { source: "/qa-services-amsterdam", destination: "/qa-services-europe", permanent: true },
      // Near-duplicate of /software-quality-assurance (same SQA intent); merged there.
      { source: "/sqa-services", destination: "/software-quality-assurance", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [...securityHeaders],
      },
      {
        // Fingerprinted build assets can stay cached forever.
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Page HTML + RSC payloads — revalidate on every request.
        source: "/:path((?!_next/static|_next/image|og$|opengraph-image|.*\\..*).*)",
        headers: htmlCacheHeaders,
      },
      {
        source: "/",
        headers: htmlCacheHeaders,
      },
    ];
  },
};

export default nextConfig;
