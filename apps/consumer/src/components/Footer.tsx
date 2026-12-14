import Image from "next/image";
import Link from "next/link";
import PixelUnionJack from "@/components/PixelUnionJack";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { CORPORATE_URL } from "@/lib/site";

const col = "mt-3 space-y-2.5 text-sm";
const heading = "text-sm font-semibold ink";
const link = "muted transition-colors hover:text-[var(--ink)]";

export default function Footer() {
  return (
    <footer className="surface-alt border-t hairline">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label="APKI 2200Li home">
              <Image src="/brand/apki-wordmark.png" alt="APKI" width={1200} height={226} className="h-6 w-auto dark:hidden" />
              <Image src="/brand/apki-wordmark-reversed.png" alt="APKI" width={1200} height={226} className="hidden h-6 w-auto dark:block" />
            </Link>
            <p className="mt-4 max-w-xs text-sm muted">
              Power that keeps going. The APKI 2200Li portable power station, made in the UK.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs muted">
              <PixelUnionJack className="h-3.5 w-7 shrink-0" />
              Designed and manufactured in Britain
            </div>
          </div>

          <div>
            <div className={heading}>Shop</div>
            <ul className={col}>
              <li><Link href="/#buy" className={link}>APKI 2200Li</Link></li>
              <li><Link href="/#specs" className={link}>Specifications</Link></li>
              <li><Link href="/delivery-returns" className={link}>Delivery, returns and warranty</Link></li>
              <li><Link href="/resources" className={link}>Manuals and support</Link></li>
              <li><Link href="/faq" className={link}>FAQ</Link></li>
              <li><Link href="/contact" className={link}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className={heading}>Legal</div>
            <ul className={col}>
              <li><Link href="/privacy-policy" className={link}>Privacy policy</Link></li>
              <li><Link href="/terms" className={link}>Terms and conditions</Link></li>
              <li><Link href="/cookies" className={link}>Cookies</Link></li>
              <li><CookieSettingsLink className={link} /></li>
              <li><Link href="/accessibility" className={link}>Accessibility</Link></li>
            </ul>
          </div>

          <div>
            <div className={heading}>Get in touch</div>
            <ul className={col}>
              <li className="muted">APK Industries Ltd</li>
              <li className="muted">Sparkhouse, Rope Walk</li>
              <li className="muted">Lincoln LN6 7DQ, United Kingdom</li>
              <li><a href="mailto:alan@apkindustries.com" className={link}>alan@apkindustries.com</a></li>
              <li>
                <a href={CORPORATE_URL} className="link-arrow">Buying for an organisation? ↗</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t hairline pt-6 text-xs muted md:flex-row md:items-center md:justify-between">
          <span>Copyright {new Date().getFullYear()} APK Industries Ltd, registered in the UK no: 07071667</span>
          <span>Prices include VAT. Free UK delivery.</span>
        </div>
      </div>
    </footer>
  );
}
