import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PixelField from "@/components/PixelField";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Questions about the APKI 2200Li, your order, delivery, returns or warranty? Contact APK Industries Ltd in Lincoln, UK.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      <PixelField />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-apki-green">
            Get in Touch
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold text-apki-navy sm:text-5xl">
            We&apos;re here to help.
          </h1>
          <p className="mt-5 max-w-md text-apki-charcoal/75">
            Ask us about the 2200Li, your order, delivery, returns or warranty. We are a small UK team and reply by email, usually within one working day.
          </p>

          <div className="mt-10 space-y-2 text-sm text-apki-charcoal/80">
            <p className="font-semibold text-apki-navy">APK Industries Ltd</p>
            <p>Sparkhouse, Rope Walk</p>
            <p>Lincoln LN6 7DQ, United Kingdom</p>
            <p className="pt-2">
              <a href="mailto:alan@apkindustries.com" className="text-apki-green hover:underline">
                alan@apkindustries.com
              </a>
            </p>
          </div>

          <div className="mt-10 text-sm text-apki-charcoal/75">
            Buying for an organisation, fleet or deployment?{" "}
            <a href="https://www.apkindustries.com/contact" className="underline">Contact our organisations team</a>.
          </div>
        </div>

        <div className="pixel-frame bg-paper p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
