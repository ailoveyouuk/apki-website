// Consumer site (single product). Set NEXT_PUBLIC_SITE_URL in Netlify once the
// shop domain is live; metadata, robots.txt and sitemap.xml all follow it.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shop.apkindustries.com";

// The corporate / organisations site.
export const CORPORATE_URL =
  process.env.NEXT_PUBLIC_CORPORATE_URL ?? "https://www.apkindustries.com";

export const SITE_NAME = "APKI 2200Li";

export const SITE_DESCRIPTION =
  "The APKI 2200Li portable power station: 2,220Wh of silent, fume-free backup power for your home, vehicle and outdoor life. Made in the UK, with free UK delivery, 30-day returns and a 2-year warranty.";
