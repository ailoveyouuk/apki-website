import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about the APKI 2200Li portable power station: what it runs, recharging, delivery, returns, warranty, safety and travel.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-apki-green">Help</p>
          <h1 className="mt-4 font-heading text-4xl font-bold text-apki-navy sm:text-5xl">
            Frequently asked questions
          </h1>
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 40}>
                <div className="py-5">
                  <h2 className="font-heading text-lg font-semibold text-apki-navy">{f.q}</h2>
                  <p className="mt-2 text-apki-charcoal/75">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-apki-charcoal/75">
            More questions? <Link href="/contact" className="underline">Contact us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
