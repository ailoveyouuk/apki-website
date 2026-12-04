# Monorepo layout

- `apps/corporate`: corporate site (apkindustries.com). Netlify site `apki-website`; root `netlify.toml` sets base `apps/corporate`.
- `apps/consumer`: consumer single-product site (shop.apkindustries.com). Second Netlify site, base directory `apps/consumer`.
- `packages/shared`: reserved for code shared by both apps (brand tokens, logos).

## Consumer site environment variables (Netlify)
`SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_TOKEN`, `SHOPIFY_VARIANT_ID`, `NEXT_PUBLIC_SHOP_ENABLED=true`, `NEXT_PUBLIC_SITE_URL` (the shop domain), `NEXT_PUBLIC_CORPORATE_URL`, plus the GA4 variables listed in `docs/SHOP-AND-ANALYTICS-SETUP.md`.

## Corporate site environment variables
`NEXT_PUBLIC_SHOP_URL` (the consumer site URL). When set, the two-way choice and "Shopping for yourself?" link appear and `/shop` pages redirect to it.
