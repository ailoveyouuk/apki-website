// Downloadable documents. Files live in /public/downloads and were carried
// over from the old site's Resources and Products pages (see
// content/old-site-assets). The old "Cookie & GDPR Notice" PDF is deliberately
// not included: the on-site Cookie Policy and Privacy Policy replace it.

export type Resource = {
  slug: string;
  group: string;
  title: string;
  description: string;
  pages: number;
  sizeKb: number;
};

export const resources: Resource[] = [
  {
    "slug": "user-manual-serial-above-002392",
    "group": "Product documentation",
    "title": "User manual: serial numbers above 002392",
    "description": "Safety, operating and charging instructions for current units.",
    "pages": 2,
    "sizeKb": 1009
  },
  {
    "slug": "user-manual-english-impaired-vision",
    "group": "Product documentation",
    "title": "User manual: English (impaired vision)",
    "description": "Safety, operating and charging instructions. April 2024 issue.",
    "pages": 2,
    "sizeKb": 1020
  },
  {
    "slug": "wifi-instructions",
    "group": "Product documentation",
    "title": "Wi-Fi router fitting instructions",
    "description": "How to attach and power the Wi-Fi router on the power station.",
    "pages": 1,
    "sizeKb": 233
  },
  {
    "slug": "fault-codes",
    "group": "Product documentation",
    "title": "Display fault codes",
    "description": "What each display fault means, and how to reset or remedy it.",
    "pages": 1,
    "sizeKb": 262
  },
  {
    "slug": "un38-3-test-report",
    "group": "Product documentation",
    "title": "UN38.3 lithium battery transport test report",
    "description": "Report TCT210111B694 for model APKI2200Li, issued 25 February 2021 by Shenzhen TCT Testing Technology (CNAS-accredited). Conclusion: qualified.",
    "pages": 20,
    "sizeKb": 1336
  },
  {
    "slug": "weee-directive",
    "group": "Environment & sustainability",
    "title": "WEEE Regulation Notice",
    "description": "APKI's obligations and take-back arrangements under the WEEE Regulations.",
    "pages": 3,
    "sizeKb": 116
  },
  {
    "slug": "sustainable-delivery-policy",
    "group": "Environment & sustainability",
    "title": "Sustainable Delivery Policy",
    "description": "How APKI keeps the impact of its deliveries low.",
    "pages": 1,
    "sizeKb": 332
  },
  {
    "slug": "complaints-procedure",
    "group": "Ethics & people",
    "title": "Complaints Procedure",
    "description": "How to make a complaint and how it is handled.",
    "pages": 4,
    "sizeKb": 156
  },
  {
    "slug": "terms-conditions-of-sale",
    "group": "Commercial & legal",
    "title": "Terms & Conditions for Sale of Goods",
    "description": "Terms for business customers buying APKI goods.",
    "pages": 7,
    "sizeKb": 119
  }
];

export const resourceGroups = [
  "Product documentation",
  "Environment & sustainability",
  "Ethics & people",
  "Commercial & legal",
] as const;

export const resourceHref = (r: Pick<Resource, "slug">) =>
  `/downloads/apki-${r.slug}.pdf`;

export const getResource = (slug: string) => resources.find((r) => r.slug === slug)!;

export function formatSize(kb: number) {
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
}
