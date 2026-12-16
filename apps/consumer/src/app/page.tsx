import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import BuyBox from "@/components/BuyBox";
import PixelIcon, { BULB, CAR, FRIDGE, KETTLE, LAPTOP, PLUG, RETURN, SHIELD, SUN, TENT, TOOLS, TRUCK, WIFI } from "@/components/PixelIcon";
import ChargingDots from "@/components/ChargingDots";
import Infographics from "@/components/Infographics";
import PixelField from "@/components/PixelField";
import ProductViewer from "@/components/ProductViewer";
import Showcase, { type ShowcaseItem } from "@/components/Showcase";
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
  { big: "Free", text: "UK delivery", icon: TRUCK },
  { big: "30 days", text: "to return it, and we pay for collection", icon: RETURN },
  { big: "2 years", text: "of warranty cover", icon: SHIELD },
  { big: "Made in the UK", text: "Designed and manufactured in Britain", icon: null },
];

const settings = [
  { src: "/images/scenes/truck.webp", alt: "APKI 2200Li portable power station in the boot of a 4x4 with the rear door open", label: "In the back of a 4x4" },
  { src: "/images/scenes/van.webp", alt: "APKI 2200Li portable power station on the bed inside a campervan, with a field visible through the windows", label: "In a campervan" },
  { src: "/images/scenes/boat.webp", alt: "APKI 2200Li portable power station on the towpath beside a moored canal narrowboat", label: "On a canal boat" },
  { src: "/images/scenes/garage.webp", alt: "APKI 2200Li portable power station on a workbench in a garage workshop with a pegboard of tools behind", label: "In the garage" },
  { src: "/images/scenes/connected.webp", alt: "APKI 2200Li portable power station with a USB-C cable and a UK three-pin plug connected", label: "Two cables, one unit" },
];

const showcaseItems: ShowcaseItem[] = [
  {
    id: "outage",
    title: "When the power goes out",
    text: "Keep the fridge, router, lights and phones going through a power cut. No fuel, no fumes and no noise, so it is safe to use indoors.",
    icon: BULB,
    chips: ["Wi-Fi router, about 200 hours", "Fridge-freezer, about 20 hours", "Lights and phones"],
    href: "/#runtimes",
    hrefLabel: "See how long it runs",
    panel: "outage",
    images: [
      { src: "/images/scenes/dark.webp", alt: "A living room in the dark during a power cut, with the APKI 2200Li switched off on the coffee table" },
      { src: "/images/scenes/lit.webp", alt: "The same living room with the APKI 2200Li switched on: its display is lit and the lamp is glowing from its power" },
    ],
  },
  {
    id: "anywhere",
    title: "Working from anywhere",
    text: "Run a laptop, monitor and router for a full working day away from a socket, in the garden office, the shed or the van.",
    icon: LAPTOP,
    chips: ["Laptop and monitor, about 25 hours", "Wi-Fi router, about 200 hours"],
    href: "/#runtimes",
    hrefLabel: "See the runtimes",
    panel: "single",
    images: [{ src: "/images/scenes/truck.webp", alt: "APKI 2200Li portable power station in the back of a 4x4 with the rear door open" }],
  },
  {
    id: "outdoors",
    title: "Vans, boats and campsites",
    text: "Charge from your vehicle while you drive, top up from solar panels, and run a kettle, a hob or a projector when you stop.",
    icon: TENT,
    chips: ["12V and 24V vehicle charging", "Solar, up to 200W", "Kettle, about 1 hour of boiling"],
    href: "/#charging",
    hrefLabel: "See how to recharge",
    panel: "trio",
    images: [
      { src: "/images/scenes/campsite.webp", alt: "APKI 2200Li portable power station on the ground beside a glowing tent and campfire at a hilltop campsite at dusk", label: "Campsite", focus: 0.3 },
      { src: "/images/scenes/boat.webp", alt: "APKI 2200Li portable power station on the towpath beside a moored canal narrowboat", label: "Canal boat", focus: 0.84 },
      { src: "/images/scenes/van.webp", alt: "APKI 2200Li portable power station inside a campervan", label: "Campervan", focus: 0.35 },
    ],
  },
  {
    id: "tools",
    title: "Tools and events",
    text: "2,000W of pure sine wave power runs power tools, sound systems and market stalls without a noisy generator.",
    icon: TOOLS,
    chips: ["2,000W pure sine wave", "No fumes", "No generator noise"],
    href: "/#specs",
    hrefLabel: "See the specification",
    panel: "single",
    images: [{ src: "/images/scenes/studio-shoot.webp", alt: "APKI 2200Li portable power station in the foreground of a photography studio, with a camera tripod and softbox behind" }],
  },
];

const stats = [
  { value: "2,220", unit: "Wh", text: "of stored energy" },
  { value: "2,000", unit: "W", text: "of pure sine wave power" },
  { value: "18.9", unit: "kg", text: "in a single, carryable unit" },
];

const runtimes = [
  { load: "Wi-Fi router", watts: "10W", time: "200", unit: "hours", icon: WIFI },
  { load: "Laptop and monitor", watts: "80W", time: "25", unit: "hours", icon: LAPTOP },
  { load: "Fridge-freezer", watts: "100W average", time: "20", unit: "hours", icon: FRIDGE },
  { load: "Electric kettle", watts: "2,000W", time: "1", unit: "hour of boiling", icon: KETTLE },
];

const charging = [
  { title: "Mains", bitmap: PLUG, text: "Plug into a normal socket. 30% to 70% in about 3 hours, and a full charge in up to 10 hours." },
  { title: "Vehicle", bitmap: CAR, text: "Charge from a 12V or 24V vehicle socket while you drive." },
  { title: "Solar", bitmap: SUN, text: "Connect solar panels (18 to 30V, up to 200W; panels not supplied) to top up off the grid." },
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
      <section id="buy" className="hero-wash relative scroll-mt-14 overflow-hidden pb-10 pt-16 text-center lg:pt-24">
        <PixelField />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <Reveal>
            <p className="eyebrow">APKI 2200Li</p>
            <h1 className="display mt-4">Power that keeps going<ChargingDots /></h1>
            <p className="lede mx-auto mt-6 max-w-2xl">
              A silent, fume-free power station for power cuts, home working and
              life away from a socket. The same design supplied to UK
              electricity network operators, now for your home.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <BuyBox />
            <p className="mt-5 flex items-center justify-center gap-2 text-xs muted">
              <PixelUnionJack className="h-3.5 w-7 shrink-0" />
              Designed and manufactured in the UK
            </p>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="relative z-10 mx-auto mt-12 max-w-4xl px-6">
            <ProductViewer />
          </div>
          <div
            role="region"
            aria-label="The APKI 2200Li in different settings"
            tabIndex={0}
            className="scroll-row relative z-10 mx-auto mt-8 max-w-6xl px-6"
          >
            {settings.map((st) => (
              <figure key={st.src} className="card-alt shot !p-0">
                <Image src={st.src} alt={st.alt} width={1400} height={1050} sizes="(min-width: 768px) 420px, 80vw" className="h-auto w-full" />
                <figcaption className="px-5 py-3 text-left text-sm font-medium text-[#01233F]">{st.label}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <p className="relative z-10 mx-auto mt-10 max-w-md px-6 text-xs muted">
          Solar panels not supplied. Buying for an organisation, fleet or
          deployment?{" "}
          <a href={`${CORPORATE_URL}/contact`} className="underline underline-offset-2">
            Talk to our organisations team
          </a>
          .
        </p>
      </section>

      {/* Promises */}
      <section aria-label="Our promises" className="surface-alt mt-10">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 lg:grid-cols-4">
          {trust.map((t) => (
            <li key={t.big}>
              {t.icon ? <PixelIcon bitmap={t.icon} className="mb-4 h-7 w-7 accent-text" /> : <PixelUnionJack className="mb-4 h-5 w-10" />}
              <div className="text-3xl font-semibold tracking-tight ink">{t.big}</div>
              <div className="mt-1.5 text-sm muted">{t.text}</div>
            </li>
          ))}
        </ul>
      </section>

      {/* The numbers */}
      <section className="surface py-24 lg:py-36">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <h2 className="headline mx-auto max-w-3xl">
              Quiet. Clean. Ready when you are.
            </h2>
            <p className="lede mx-auto mt-6 max-w-2xl">
              No engine, no exhaust and no maintenance. Plug in, switch on, and
              carry on with your day.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-12 sm:grid-cols-3">
            {stats.map((st, i) => (
              <Reveal key={st.unit} delay={i * 100}>
                <div className="stat-number">
                  {st.value}
                  <span className="text-[0.5em] font-semibold">{st.unit}</span>
                </div>
                <div className="mt-3 text-base muted">{st.text}</div>
              </Reveal>
            ))}
          </div>
          <Infographics />
        </div>
      </section>

      {/* What it is for */}
      <section id="what-it-runs" className="surface-alt scroll-mt-14 pt-24 lg:pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="headline">Made for real life.</h2>
          </Reveal>
          <Showcase items={showcaseItems} />
        </div>
      </section>

      {/* Runtimes */}
      <section id="runtimes" className="surface scroll-mt-14 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="panel relative overflow-hidden px-8 py-14 lg:px-16 lg:py-20">
            <PixelField light />
            <Reveal className="relative z-10">
              <h2 className="headline !text-white">How long will it last?</h2>
              <p className="mt-4 max-w-2xl text-lg text-white/92">
                With 2,220Wh of storage, runtime depends on what you plug in.
                These examples are approximate and assume a full battery; real
                running time varies with temperature, battery condition and how
                hard each appliance works.
              </p>
            </Reveal>
            <div className="relative z-10 mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2">
              {runtimes.map((r, i) => (
                <Reveal key={r.load} delay={i * 80}>
                  <div className="h-full bg-[var(--panel)] p-8">
                    <div className="flex items-center gap-3 text-sm text-white/90">
                      <PixelIcon bitmap={r.icon} className="h-6 w-6 text-white" />
                      <span>{r.load} <span className="text-white/85">({r.watts})</span></span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2 text-5xl font-semibold tracking-tight text-white">
                      <span className="text-xl font-medium text-white/90">about</span>
                      {r.time}
                      <span className="text-xl font-medium text-white/90">{r.unit}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Charging */}
      <section id="charging" className="surface scroll-mt-14 pb-24 lg:pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="headline">Recharge three ways.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {charging.map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <div className="card-alt h-full !p-8">
                  <PixelIcon bitmap={c.bitmap} className="h-10 w-10 accent-text" />
                  <h3 className="mt-6 text-2xl ink">{c.title}</h3>
                  <p className="mt-3 text-base text-body">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust and proof */}
      <section className="surface-alt py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <h2 className="headline">Built for the moments that matter.</h2>
            <p className="lede mt-6">
              Since 2021 the APKI power station has been supplied to four UK
              electricity distribution network operators to keep customers&apos;
              homes running during outages, and it has been independently tested
              on home medical equipment at Queens Medical Centre, Nottingham.
              Designed and made in the UK by an ISO 9001 and ISO 14001 certified
              manufacturer.
            </p>
            <Link href="/resources" className="btn btn-secondary mt-9">
              Manuals and test reports
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="surface scroll-mt-14 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="headline">Technical specification.</h2>
          </Reveal>
          <div className="mt-12 border-t hairline">
            {shopSpecLabels
              .map((label) => specs.find((s) => s.label === label))
              .filter((row): row is NonNullable<typeof row> => Boolean(row))
              .map((row) => (
                <div key={row.label} className="flex flex-col gap-1 border-b hairline py-5 sm:flex-row sm:gap-8">
                  <div className="w-full shrink-0 text-sm muted sm:w-64">{row.label}</div>
                  <div className="text-base ink">{row.value}</div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="surface-alt scroll-mt-14 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <h2 className="headline">Questions, answered.</h2>
          </Reveal>
          <div className="mt-12 border-t hairline">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item group border-b hairline py-5">
                <summary className="flex items-center justify-between gap-6 text-lg font-semibold ink">
                  {f.q}
                  <span aria-hidden="true" className="faq-icon text-2xl font-normal accent-text">+</span>
                </summary>
                <p className="mt-3 text-base text-body">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-base muted">
            Still unsure?{" "}
            <Link href="/contact" className="link-arrow">Ask us a question</Link>
          </p>
        </div>
      </section>

      {/* Closing band, in the corporate site's brand green */}
      <section className="band-green relative overflow-hidden py-20 text-center lg:py-28">
        <PixelField light />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <h2 className="headline text-white">Power that keeps going.</h2>
          <p className="lede mx-auto mt-4 max-w-xl text-white/85">
            Made in the UK, supplied to UK electricity network operators, and now available for your home.
          </p>
          <Link href="/#buy" className="btn btn-on-panel mt-8">Back to the APKI 2200Li</Link>
        </div>
      </section>
    </>
  );
}
