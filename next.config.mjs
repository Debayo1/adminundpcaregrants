/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "udpcaregrants-server-production.up.railway.app",
      "res.cloudinary.com",
    ],
  },
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
          { key: "Pragma", value: "no-cache" },
        ],
      },
    ];
  },
};

export default nextConfig;
