/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() { return [{ source: "/work/maddlo-construction", destination: "/work/madolo-innovative-construction", permanent: true }]; },
  async headers() {
    const development = process.env.NODE_ENV === "development";
    const monitoringPolicy = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      `connect-src 'self' https://api.web3forms.com${development ? " ws: wss:" : ""}`,
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
    ].join("; ");
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" },
        // Stage the broader policy without breaking Next.js or contact links.
        { key: "Content-Security-Policy-Report-Only", value: monitoringPolicy },
      ],
    }];
  },
};

export default nextConfig;
