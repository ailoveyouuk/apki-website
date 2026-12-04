import Image from "next/image";
import Link from "next/link";
import PixelUnionJack from "@/components/PixelUnionJack";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { CORPORATE_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-apki-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label="APKI 2200Li home">
              <Image src="/brand/apki-wordmark-reversed.png" alt="APKI" width={1200} height={226} className="h-7 w-auto" />
            </Link>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              Power that keeps going. The APKI 2200Li portable power station, made in the UK.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/60">
              <PixelUnionJack className="h-3.5 w-7 shrink-0" />
              Designed &amp; manufactured in Britain
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-wide text-apki-yellow">Shop</div>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li><Link href="/#buy" className="hover:text-white">APKI 2200Li</Link></li>
              <li><Link href="/#specs" className="hover:text-white">Specifications</Link></li>
              <li><Link href="/delivery-returns" className="hover:text-white">Delivery, returns &amp; warranty</Link></li>
              <li><Link href="/resources" className="hover:text-white">Manuals &amp; support</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-wide text-apki-yellow">Legal</div>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
              <li><Link href="/cookies" className="hover:text-white">Cookies</Link></li>
              <li><CookieSettingsLink className="hover:text-white" /></li>
              <li><Link href="/accessibility" className="hover:text-white">Accessibility</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-wide text-apki-yellow">Contact</div>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>APK Industries Ltd</li>
              <li>Sparkhouse, Rope Walk</li>
              <li>Lincoln LN6 7DQ, United Kingdom</li>
              <li><a href="mailto:alan@apkindustries.com" className="hover:text-white">alan@apkindustries.com</a></li>
              <li>
                <a href={CORPORATE_URL} className="hover:text-white">Buying for an organisation? ↗</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <span>Copyright {new Date().getFullYear()} APK Industries Ltd, registered in the UK no: 07071667</span>
          <span>Prices include VAT. Free UK delivery.</span>
        </div>
      </div>
    </footer>
  );
}
