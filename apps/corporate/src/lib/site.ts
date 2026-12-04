// Central place for the production site URL. Update this once when the
// domain goes live and metadata, robots.txt, and sitemap.xml all follow.
export const SITE_URL = "https://www.apkindustries.com";

export const SITE_NAME = "APKI";

export const SITE_DESCRIPTION =
  "APK Industries designs and manufactures ruggedised, zero-emission Portable Power Stations, field-proven in life-critical UK medical deployments, now built for humanitarian aid, NGOs, defence, and emergency services operations worldwide.";

// Consumer shop site. Left unset until the shop site is live; the two-way
// choice and the "Shopping for yourself?" link only appear once it is set.
export const SHOP_URL = process.env.NEXT_PUBLIC_SHOP_URL ?? "";
