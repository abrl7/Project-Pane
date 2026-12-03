import type { NextConfig } from "next";

// Security headers (CLAUDE.md §5, OWASP A05 Security Misconfiguration).
// A Content-Security-Policy needs per-request nonces for Next.js scripts; it gets its own PR.
const securityHeaders = [
  // Browsers must only use HTTPS for this site for 2 years (ignored on http://localhost).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Don't guess content types — stops a text upload being executed as a script.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Send only our origin (not full URLs with query strings) to other sites.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Nobody may embed our pages in an iframe (clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  // We never need these browser features; deny them outright.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  // Don't advertise the framework in an `X-Powered-By` header.
  poweredByHeader: false,
  // @pane/ui ships TypeScript source (just-in-time package); Next compiles it with the app.
  transpilePackages: ["@pane/ui"],
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
