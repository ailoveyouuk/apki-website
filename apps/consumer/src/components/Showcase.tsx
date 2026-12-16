"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import PixelIcon, { BOAT, TENT, VAN } from "@/components/PixelIcon";

const ICONS: Record<string, string[]> = { TENT, BOAT, VAN };

export type ShowcaseItem = {
  id: string;
  title: string;
  text: string;
  icon: string[];
  chips: string[];
  href: string;
  hrefLabel: string;
  panel: "outage" | "single" | "trio";
  images: { src: string; alt: string; label?: string; icon?: string }[];
};

function useMedia(query: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return m;
}

function Device({ src, alt, className = "", style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute inset-0 flex items-center justify-center p-[9%] ${className}`} style={style}>
      <Image src={src} alt={alt} width={1400} height={1400} sizes="(min-width: 1024px) 40vw, 80vw" className="h-auto max-h-full w-auto max-w-full object-contain drop-shadow-[0_28px_28px_rgba(1,35,63,0.28)]" />
    </div>
  );
}

function Panel({ item, active }: { item: ShowcaseItem; active: boolean }) {
  const [lit, setLit] = useState(false);
  useEffect(() => {
    if (item.panel !== "outage") return;
    // Lit a moment after the tile opens; reset once it has faded out.
    const t = window.setTimeout(() => setLit(active), active ? 1300 : 1000);
    return () => window.clearTimeout(t);
  }, [active, item.panel]);

  if (item.panel === "outage") {
    const [off, on] = item.images;
    return (
      <div className="absolute inset-0 bg-[#050d16]">
        <Device src={off.src} alt={lit ? "" : off.alt} style={{ filter: "brightness(0.16) saturate(0.6)" }} />
        <div className="absolute inset-0 transition-opacity duration-[1400ms] ease-out" style={{ opacity: lit ? 1 : 0 }}>
          <div className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 55%, rgba(172,171,15,0.38), rgba(40,115,10,0.16) 55%, transparent 80%)" }} />
          <Device src={on.src} alt={lit ? on.alt : ""} />
        </div>
        <div className="absolute left-5 top-5 rounded-full bg-white/12 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
          <span>{lit ? "Powered by APKI" : "Power cut"}</span>
        </div>
      </div>
    );
  }
  if (item.panel === "trio") {
    const tones = ["#dfead6", "#e3e9ef", "#eee9dc"];
    return (
      <div className="absolute inset-0 grid grid-cols-3 gap-2 bg-[var(--surface-alt)] p-2">
        {item.images.map((im, k) => (
          <div key={im.src} className="relative overflow-hidden rounded-[24px]" style={{ background: tones[k % 3] }}>
            <Device src={im.src} alt={im.alt} className="!p-[6%] !pb-[22%]" style={{ transform: active ? "scale(1)" : "scale(0.92)", transition: `transform 900ms ease-out ${k * 90}ms` }} />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 px-3 pb-3 text-sm font-medium text-[#01233F]">
              {im.icon && <PixelIcon bitmap={ICONS[im.icon]} className="h-5 w-5 shrink-0 text-[#28730A]" />}
              {im.label}
            </div>
          </div>
        ))}
      </div>
    );
  }
  const im = item.images[0];
  return (
    <div className="absolute inset-0" style={{ background: item.id === "tools" ? "linear-gradient(160deg,#e3e9ef,#f1f4f7)" : "linear-gradient(160deg,#dfead6,#eef3e8)" }}>
      <Device src={im.src} alt={im.alt} style={{ transform: active ? "scale(1)" : "scale(0.94)", transition: "transform 900ms ease-out" }} />
    </div>
  );
}

function Body({ item }: { item: ShowcaseItem }) {
  return (
    <div>
      <p className="mt-3 text-base text-body lg:text-lg">{item.text}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {item.chips.map((c) => (
          <li key={c} className="rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-3 py-1 text-sm ink">{c}</li>
        ))}
      </ul>
      <Link href={item.href} className="link-arrow mt-5 inline-block">{item.hrefLabel} &rarr;</Link>
    </div>
  );
}

export default function Showcase({ items }: { items: ShowcaseItem[] }) {
  const n = items.length;
  const desktop = useMedia("(min-width: 1024px)");
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const lock = useRef(0);

  // Desktop: the scroll position inside the tall section decides the tile.
  useEffect(() => {
    if (!desktop) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (performance.now() < lock.current) return;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(0.9999, Math.max(0, -r.top / Math.max(1, span)));
      setActive(Math.floor(p * n));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [desktop, n]);

  const choose = useCallback(
    (i: number) => {
      setActive(i);
      if (!desktop) return;
      const el = wrap.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      lock.current = performance.now() + 900;
      window.scrollTo({ top: top + ((i + 0.5) / n) * span, behavior: "smooth" });
      window.setTimeout(() => {
        lock.current = 0;
      }, 950);
    },
    [desktop, n]
  );

  const stack = (
    <div className="flex flex-col gap-3" role="list" aria-label="Ways to use the APKI 2200Li">
      {items.map((it, i) => {
        const on = i === active;
        return (
          <div
            key={it.id}
            role="listitem"
            className="card origin-left !p-0 transition-[transform,opacity,box-shadow] duration-500 ease-out"
            style={{
              transform: on ? "scale(1)" : "scale(0.95)",
              opacity: on ? 1 : 0.74,
              boxShadow: on ? "0 24px 60px -34px rgba(1,35,63,0.45)" : "none",
            }}
          >
            <button
              type="button"
              onClick={() => choose(i)}
              aria-expanded={on}
              aria-controls={`tile-${it.id}`}
              className="flex w-full items-center gap-4 p-5 text-left lg:p-6"
            >
              <PixelIcon bitmap={it.icon} className={`h-9 w-9 shrink-0 accent-text ${on ? "" : "opacity-80"}`} />
              <span className={`flex-1 font-semibold ink transition-all duration-500 ${on ? "text-2xl" : "text-lg"}`}>{it.title}</span>
              <span aria-hidden="true" className={`flex h-9 shrink-0 items-center gap-2 rounded-full border hairline px-3 text-sm ink transition-colors ${on ? "" : "bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]"}`}>
                <span className="hidden sm:inline">{on ? "Open" : "Explore"}</span>
                <span className={`text-lg leading-none transition-transform duration-500 ${on ? "rotate-45" : ""}`}>+</span>
              </span>
            </button>
            <div id={`tile-${it.id}`} className={`grid px-5 transition-[grid-template-rows,padding] duration-500 ease-out lg:px-6 ${on ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr] pb-0"}`}>
              <div className="min-h-0 overflow-hidden">
                <Body item={it} />
                {/* Phone and tablet: the scene opens under the tile. */}
                {!desktop && on && (
                  <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-3xl">
                    <Panel item={it} active />
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <p className="mt-1 hidden px-2 text-sm muted lg:block">Scroll to move through, or choose any tile.</p>
    </div>
  );

  const scenes = (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[36px] bg-[var(--surface-alt)] shadow-[0_30px_70px_-35px_rgba(1,35,63,0.5)]">
      {items.map((it, i) => (
        <div
          key={it.id}
          aria-hidden={i !== active}
          className="absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-out"
          style={{ opacity: i === active ? 1 : 0, transform: i === active ? "scale(1)" : "scale(1.04)", pointerEvents: i === active ? "auto" : "none" }}
        >
          <Panel item={it} active={i === active} />
        </div>
      ))}
      <div className="pointer-events-none absolute bottom-5 right-5 flex gap-1.5" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full bg-white/90 transition-all duration-500 ${i === active ? "w-8" : "w-1.5 opacity-60"}`} />
        ))}
      </div>
    </div>
  );

  if (!desktop) {
    return <div className="mt-12">{stack}</div>;
  }
  return (
    <div ref={wrap} style={{ height: `${n * 78 + 22}svh` }} className="relative mt-8">
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] items-center">
        <div className="grid w-full grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-10">
          {stack}
          {scenes}
        </div>
      </div>
    </div>
  );
}
