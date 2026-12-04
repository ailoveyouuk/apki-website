import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import BuyBox from "@/components/BuyBox";
import PixelUnionJack from "@/components/PixelUnionJack";
import Reveal from "@/components/Reveal";
import TrackEvent from "@/components/TrackEvent";
import { specs } from "@/lib/content";
import { CORPORATE_URL, SITE_URL } from "@/lib/site";
import { PRODUCT, PRODUCT_URL, shopEnabled } from "@/lib/shop";
import { faqs } from "@/lib/faqs";

export function generateMetadata(): Metadata {
  return {
    title: { absolute: "APKI 2200Li Portable Power Station: Home Backup Power, Made in the UK" },
    description:
      "2,220Wh portable power station for power cuts, home working, vans and the outdoors. Silent, fume-free, made in the UK. Free UK delivery, 30-day returns, 2-year warranty.",
    alternates: { canonical: "/" },
    robots: shopEnabled() ? { index: true, follow: true } : { index: false, follow: true },
  };
}

const trust = [
  { title: "Free UK delivery", text: "Included in the price." },
  { title: "30-day returns", text: "We pay for collection." },
  { title: "2-year warranty", text: "Comprehensive cover." },
  { title: "Made in the UK", text: "Lincoln, England." },
];

const uses = [
  {
    title: "When the power goes out",
    text: "Keep the fridge, router, lights and phones going through a power cut, with no fuel, no fumes and no noise. Safe to use indoors.",
  },
  {
    title: "Working from anywhere",
    text: "Run a laptop, monitor and router for a full working day away from a socket, in the garden office, the shed or the van.",
  },
  {
    title: "Vans, boats and campsites",
    text: "Charge from your vehicle while you drive, top up from solar panels, and run a kettle, a hob or a projector when you stop.",
  },
  {
    title: "Tools and events",
    text: "2,000W of pure sine wave power runs power tools, sound systems and market stalls without a noisy generator.",
  },
];

const runtimes = [
  { load: "Wi-Fi router (10W)", time: "about 200 hours" },
  { load: "Laptop and monitor (80W)", time: "about 25 hours" },
  { load: "Fridge-freezer (average 100W)", time: "about 20 hours" },
  { load: "Electric kettle (2,000W)", time: "about 1 hour of boiling" },
];

const charging = [
  { title: "Mains", text: "Plug into a normal socket. 30% to 70% in about 3 hours, and a full charge in up to 10 hours." },
  { title: "Vehicle", text: "Charge from a 12V or 24V vehicle socket while you drive." },
  { title: "Solar", text: "Connect solar panels (18 to 30V, up to 200W; panels not supplied) to top up off-grid." },
];

const shopSpecLabels = [
  "Capacity",
  "Rated Power / Continuous Power",
  "Battery Type",
  "AC Output",
  "USB Output",
  "USB 3.0",
  "Type-C Output",
  "AC Charge Input",
  "Vehicle (12/24V) Charge Input",
  "Solar (PV) Charge Input",
  "Recharge Time (0–100%)",
  "Weight / Dimensions",
  "Warranty",
];

export default function HomePage() {
  const live = shopEnabled();

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: PRODUCT.name,
      description: PRODUCT.description,
      image: PRODUCT.images.map((src) => `${SITE_URL}${src}`),
      sku: PRODUCT.mpn,
      mpn: PRODUCT.mpn,
      ...(PRODUCT.gtin ? { gtin: PRODUCT.gtin } : {}),
      brand: { "@type": "Brand", name: PRODUCT.brand },
      manufacturer: { "@type": "Organization", name: "APK Industries Ltd" },
      countryOfOrigin: { "@type": "Country", name: "United Kingdom" },
      url: PRODUCT_URL,
      // Only advertise an Offer when the shop can actually sell it.
      ...(live
        ? {
            offers: {
              "@type": "Offer",
              url: PRODUCT_URL,
              priceCurrency: "GBP",
              price: PRODUCT.priceGbp.toFixed(2),
              priceValidUntil: "2027-12-31",
              itemCondition: "https://schema.org/NewCondition",
              availability: "https://schema.org/InStock",
              seller: { "@type": "Organization", name: "APK Industries Ltd" },
              shippingDetails: {
                "@type": "OfferShippingDetails",
                shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "GBP" },
                shippingDestination: { "@type": "DefinedRegion", addressCountry: "GB" },
              },
              hasMerchantReturnPolicy: {
                "@type": "MerchantReturnPolicy",
                applicableCountry: "GB",
                returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
                merchantReturnDays: 30,
                returnFees: "https://schema.org/FreeReturn",
              },
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}

      <TrackEvent
        name="view_item"
        params={{
          currency: "GBP",
          ...(live ? { value: PRODUCT.priceGbp } : {}),
          items: [
            {
              item_id: PRODUCT.mpn,
              item_name: PRODUCT.name,
              item_brand: PRODUCT.brand,
              ...(live ? { price: PRODUCT.priceGbp } : {}),
            },
          ],
        }}
      />

      {/* Hero and buy box */}
      <section id="buy" className="bg-paper py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="pixel-frame overflow-hidden bg-white">
              <Image
                src={PRODUCT.images[0]}
                alt="APKI 2200Li portable power station, front three-quarter view"
                width={1200}
                height={1200}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {PRODUCT.images.slice(1).map((src, i) => (
                <div key={src} className="pixel-frame overflow-hidden bg-white">
                  <Image
                    src={src}
                    alt={["APKI 2200Li portable power station, front", "APKI 2200Li portable power station, side angle", "APKI 2200Li portable power station, rear connections"][i] ?? "APKI 2200Li portable power station"}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-apki-green">
              Home, vehicle and outdoor power
            </p>
            <h1 className="mt-5 font-heading text-5xl font-bold leading-[0.95] text-apki-navy sm:text-6xl">
              APKI 2200Li.
              <br />
              Power that keeps going.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-apki-charcoal/75">
              A silent, fume-free 2,220Wh power station for power cuts, home
              working, vans and the outdoors. The same design supplied to UK
              electricity network operators, now available for your home.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-apki-charcoal/75">
              <PixelUnionJack className="h-3.5 w-7 shrink-0" />
              Designed &amp; manufactured in the UK
            </div>

            <BuyBox />

            <p className="mt-6 text-xs text-apki-charcoal/75">
              Solar panels not supplied. Buying for an organisation, fleet or
              deployment?{" "}
              <a href={`${CORPORATE_URL}/contact`} className="underline">
                Talk to our organisations team
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Our promises" className="border-y border-black/10 bg-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-6 lg:grid-cols-4 lg:px-10">
          {trust.map((t) => (
            <li key={t.title}>
              <div className="font-heading text-lg font-semibold text-apki-navy">{t.title}</div>
              <div className="text-sm text-apki-charcoal/75">{t.text}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* What it is for */}
      <section id="what-it-runs" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-apki-navy sm:text-4xl">
              Always ready when you need it
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 border-t border-black/10 pt-10 md:grid-cols-2">
            {uses.map((u, i) => (
              <Reveal key={u.title} delay={i * 100}>
                <h3 className="font-heading text-xl font-semibold text-apki-navy">{u.title}</h3>
                <p className="mt-2 text-apki-charcoal/75">{u.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Runtimes */}
      <section className="bg-paper py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-apki-navy sm:text-4xl">
              How long will it last?
            </h2>
            <p className="mt-4 text-apki-charcoal/75">
              With 2,220Wh of storage, runtime depends on what you plug in. These
              examples are approximate and assume a full battery; real running
              time varies with temperature, battery condition and how hard each
              appliance works.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {runtimes.map((r) => (
                <div key={r.load} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="text-apki-navy">{r.load}</span>
                  <span className="font-heading text-lg font-semibold text-apki-green">{r.time}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Charging */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-apki-navy sm:text-4xl">
              Recharge three ways
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {charging.map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <h3 className="font-heading text-xl font-semibold text-apki-navy">{c.title}</h3>
                <p className="mt-2 text-sm text-apki-charcoal/75">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust and proof */}
      <section className="bg-apki-navy py-20 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Built for the moments that matter
            </h2>
            <p className="mt-5 text-lg text-white/80">
              Since 2021 the APKI power station has been supplied to four UK
              electricity distribution network operators to keep customers&apos;
              homes running during outages, and it has been independently tested
              on home medical equipment at Queens Medical Centre, Nottingham.
              Designed and made in Lincoln by an ISO 9001 and ISO 14001 certified
              manufacturer.
            </p>
            <Link
              href="/resources"
              className="mt-8 inline-block rounded-sm border border-white/60 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-apki-navy"
            >
              Manuals and test reports
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-apki-navy sm:text-4xl">
              Technical specification
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-black/10 border-t border-black/10">
            {shopSpecLabels
              .map((label) => specs.find((s) => s.label === label))
              .filter((row): row is NonNullable<typeof row> => Boolean(row))
              .map((row) => (
                <div key={row.label} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:gap-6">
                  <div className="w-full shrink-0 text-xs font-semibold uppercase tracking-wide text-apki-charcoal/75 sm:w-60">
                    {row.label}
                  </div>
                  <div className="text-sm text-apki-navy">{row.value}</div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-apki-navy sm:text-4xl">
              Questions, answered
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item group py-4">
                <summary className="flex items-center justify-between gap-6 font-heading text-lg font-semibold text-apki-navy">
                  {f.q}
                  <span aria-hidden="true" className="faq-icon text-apki-green">+</span>
                </summary>
                <p className="mt-3 text-apki-charcoal/75">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm text-apki-charcoal/75">
            Still unsure?{" "}
            <Link href="/contact" className="underline">Ask us a question</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
