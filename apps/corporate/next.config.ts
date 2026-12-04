import type { NextConfig } from "next";

// Once the consumer shop site is live (NEXT_PUBLIC_SHOP_URL set), the old
// in-site shop pages move there.
const shopUrl = process.env.NEXT_PUBLIC_SHOP_URL;

const nextConfig: NextConfig = {
  async redirects() {
    return shopUrl
      ? [
          { source: "/shop", destination: shopUrl, permanent: true },
          { source: "/shop/apki-2200li", destination: shopUrl, permanent: true },
          { source: "/delivery-returns", destination: `${shopUrl}/delivery-returns`, permanent: true },
        ]
      : [];
  },
};

export default nextConfig;
