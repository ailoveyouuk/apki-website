"use client";

import Image from "next/image";
import { useState } from "react";

const views = [
  { src: "/images/cutouts/pps-angle-1.webp", label: "Front left", alt: "APKI 2200Li portable power station, front three-quarter view showing the UK sockets, display and USB ports" },
  { src: "/images/cutouts/pps-angle-2.webp", label: "Front right", alt: "APKI 2200Li portable power station, three-quarter view from the other side showing the ventilation grille" },
  { src: "/images/cutouts/pps-front.webp", label: "Front", alt: "APKI 2200Li portable power station, front view of the control panel: two UK sockets, display, power button, USB-C, USB-A and 12V outputs" },
  { src: "/images/cutouts/pps-back.webp", label: "Rear", alt: "APKI 2200Li portable power station, rear view showing the operating instructions label" },
];

export default function ProductViewer() {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative mx-auto aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-[36px] shadow-[0_30px_70px_-35px_rgba(1,35,63,0.45)]">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg,#f4f6f3 0%,#e9efe5 62%,#dde7d6 100%)" }} />
        <div aria-hidden="true" className="absolute left-1/2 bottom-[18%] h-[5%] w-[44%] -translate-x-1/2 rounded-[50%] bg-[#01233F]/25 blur-xl" />
        {views.map((v, k) => (
          <div
            key={v.src}
            className="absolute left-1/2 transition-all duration-500 ease-out"
            style={{
              width: "46%",
              bottom: "21.5%",
              transform: `translateX(-50%) scale(${k === i ? 1 : 0.97})`,
              opacity: k === i ? 1 : 0,
            }}
            aria-hidden={k !== i}
          >
            <Image src={v.src} alt={k === i ? v.alt : ""} width={1400} height={1400} className="h-auto w-full" priority={k === 0} sizes="(min-width: 768px) 360px, 46vw" />
          </div>
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-black/10 to-transparent" />
      </div>
      <div className="mx-auto mt-4 flex max-w-3xl justify-center gap-2" role="group" aria-label="Choose a view of the APKI 2200Li">
        {views.map((v, k) => (
          <button
            key={v.src}
            type="button"
            onClick={() => setI(k)}
            aria-pressed={k === i}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              k === i ? "border-transparent bg-[var(--ink)] text-[var(--surface)]" : "hairline ink hover:bg-[color-mix(in_srgb,var(--ink)_6%,transparent)]"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}
