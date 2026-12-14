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

export default function Header({ shopLive }: { shopLive: boolean }) {
  const [open, setOpen] = useState(false);
  const cta = shopLive ? "Buy" : "Register interest";

  return (
    <header className="glass-bar sticky top-0 z-50">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="APKI 2200Li home" className="flex items-center">
          <Image src="/brand/apki-wordmark.png" alt="APKI" width={1200} height={226} priority className="h-6 w-auto dark:hidden" />
          <Image src="/brand/apki-wordmark-reversed.png" alt="APKI" width={1200} height={226} priority className="hidden h-6 w-auto dark:block" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-[0.8125rem] text-body muted transition-colors hover:text-[var(--ink)]">
              {link.label}
            </Link>
          ))}
          <SearchBox />
          <Link href="/#buy" className="btn btn-primary btn-small">
            {cta}
          </Link>
        </nav>

        <button className="-mr-2 p-2 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className={`block h-0.5 w-5 bg-[var(--ink)] transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
          <span className={`mt-[7px] block h-0.5 w-5 bg-[var(--ink)] transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="surface border-t hairline px-6 pb-8 pt-4 md:hidden">
          <SearchBox variant="inline" onNavigate={() => setOpen(false)} />
          <ul className="mt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b hairline">
                <Link href={link.href} className="block py-3.5 text-xl font-semibold ink" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="border-b hairline">
              <a href={CORPORATE_URL} className="block py-3.5 text-xl font-semibold ink">
                For organisations
              </a>
            </li>
          </ul>
          <Link href="/#buy" className="btn btn-primary mt-6 w-full" onClick={() => setOpen(false)}>
            {cta}
          </Link>
        </div>
      )}
    </header>
  );
}
