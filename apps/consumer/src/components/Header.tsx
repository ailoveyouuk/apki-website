"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import SearchBox from "@/components/SearchBox";
import { CORPORATE_URL } from "@/lib/site";

const NAV_LINKS = [
  { href: "/#what-it-runs", label: "What it runs" },
  { href: "/#specs", label: "Specs" },
  { href: "/delivery-returns", label: "Delivery & returns" },
  { href: "/resources", label: "Support" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" aria-label="APKI 2200Li home" className="flex items-center">
          <Image src="/brand/apki-wordmark.png" alt="APKI" width={1200} height={226} priority className="h-7 w-auto dark:hidden" />
          <Image src="/brand/apki-wordmark-reversed.png" alt="APKI" width={1200} height={226} priority className="hidden h-7 w-auto dark:block" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold uppercase tracking-wide text-apki-charcoal transition-colors hover:text-apki-green">
              {link.label}
            </Link>
          ))}
          <SearchBox />
          <Link href="/#buy" className="hidden rounded-sm bg-apki-green px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-apki-navy lg:inline-block">
            Buy now
          </Link>
        </nav>

        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className="block h-0.5 w-6 bg-apki-navy" />
          <span className="mt-1.5 block h-0.5 w-6 bg-apki-navy" />
          <span className="mt-1.5 block h-0.5 w-6 bg-apki-navy" />
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-black/5 bg-white px-6 py-4 md:hidden">
          <SearchBox variant="inline" onNavigate={() => setOpen(false)} />
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 text-sm font-semibold uppercase tracking-wide text-apki-charcoal" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a href={CORPORATE_URL} className="py-2 text-sm font-semibold uppercase tracking-wide text-apki-charcoal">
            For organisations
          </a>
          <Link href="/#buy" className="mt-2 inline-block rounded-sm bg-apki-green px-5 py-2.5 text-center text-sm font-semibold uppercase tracking-wide text-white" onClick={() => setOpen(false)}>
            Buy now
          </Link>
        </div>
      )}
    </header>
  );
}
