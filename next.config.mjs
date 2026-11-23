/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Unlisted client pages: plain HTML in public/for, served at a clean URL and kept out of search.
  async rewrites() {
    return [{ source: "/for/crypto-saving-expert", destination: "/for/crypto-saving-expert.html" }];
  },
  async headers() {
    return [{ source: "/for/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
