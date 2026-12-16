"use client";

import { useEffect, useRef, useState } from "react";
import PixelIcon, { SPEAKER, LEAF, BATTERY, NOFUMES, BOLT } from "@/components/PixelIcon";
import CountUp from "@/components/CountUp";
import { measured, noiseReferences } from "@/lib/claims";

const SCALE_MIN = 30;
const SCALE_MAX = 90;
const BLOCKS = 24;

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

function Tbc({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-full bg-[#f1f0b8] px-3 py-1 text-xs font-semibold text-[#3a3a3a]">
      {children}
    </span>
  );
}

/* Sound: a scale of pixel blocks from a whisper to a petrol generator. */
function Sound({ on }: { on: boolean }) {
  const db = measured.noiseDbA;
  const fillTo = db === null ? 0 : Math.round(((db - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * BLOCKS);
  return (
    <div className="card-alt h-full !p-8 text-left">
      <div className="flex items-center gap-3 accent-text">
        <PixelIcon bitmap={SPEAKER} className="h-8 w-8" />
        <span className="eyebrow !text-base">Sound</span>
      </div>
      <div className="mt-6 min-h-[5.5rem]">
        {db === null ? (
          <>
            <div className="stat-number !text-[2.25rem]">Quiet by design</div>
            <div className="mt-3"><Tbc>Test figure to be confirmed</Tbc></div>
          </>
        ) : (
          <>
            <div className="stat-number">
              {on ? <CountUp to={db} /> : 0}
              <span className="text-[0.5em] font-semibold"> dB</span>
            </div>
            <div className="mt-2 text-sm muted">{measured.noiseCondition}</div>
          </>
        )}
      </div>
      <div className="mt-6 flex gap-[3px]" role="img" aria-label={db === null ? "Decibel scale from a whisper to a petrol generator" : `${db} decibels on a scale from a whisper to a petrol generator`}>
        {Array.from({ length: BLOCKS }).map((_, i) => {
          const filled = i < fillTo;
          return (
            <span
              key={i}
              className="h-7 flex-1 rounded-[3px] transition-all duration-500"
              style={{
                transitionDelay: `${i * 28}ms`,
                background: filled && on ? "var(--accent)" : "color-mix(in srgb, var(--ink) 12%, transparent)",
                transform: on ? "scaleY(1)" : "scaleY(0.4)",
                opacity: on ? 1 : 0.5,
              }}
            />
          );
        })}
      </div>
      <div className="mt-3 flex justify-between text-xs muted">
        {[noiseReferences[0], noiseReferences[2], noiseReferences[4]].map((r) => (
          <span key={r.label}>
            {r.label}
            <br />
            about {r.db} dB
          </span>
        ))}
      </div>
    </div>
  );
}

/* Emissions: zero at the point of use. */
function Clean({ on }: { on: boolean }) {
  return (
    <div className="card-alt h-full !p-8 text-left">
      <div className="flex items-center gap-3 accent-text">
        <PixelIcon bitmap={LEAF} className="h-8 w-8" />
        <span className="eyebrow !text-base">Emissions</span>
      </div>
      <div className="mt-6 min-h-[5.5rem]">
        <div className="stat-number">
          {on ? <CountUp to={0} /> : 0}
          <span className="text-[0.5em] font-semibold"> g</span>
        </div>
        <div className="mt-2 text-sm muted">of exhaust at the point of use</div>
      </div>
      <ul className="mt-6 grid grid-cols-3 gap-3 text-center text-xs text-body">
        {[
          { icon: NOFUMES, label: "No fumes" },
          { icon: BOLT, label: "No fuel" },
          { icon: BATTERY, label: "No engine" },
        ].map((c, i) => (
          <li
            key={c.label}
            className="rounded-2xl border hairline px-2 py-4 transition-all duration-500"
            style={{ transitionDelay: `${300 + i * 140}ms`, opacity: on ? 1 : 0, transform: on ? "none" : "translateY(10px)" }}
          >
            <PixelIcon bitmap={c.icon} className="mx-auto h-7 w-7 accent-text" />
            <div className="mt-2">{c.label}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Storage: charge held over twelve months. */
function Ready({ on }: { on: boolean }) {
  const loss = measured.selfDischargePctPerMonth;
  const known = loss !== null;
  const yEnd = known ? 20 + Math.min(70, loss * 12 * 0.7) : 20;
  const path = `M12,20 L228,${yEnd}`;
  return (
    <div className="card-alt h-full !p-8 text-left">
      <div className="flex items-center gap-3 accent-text">
        <PixelIcon bitmap={BATTERY} className="h-8 w-8" />
        <span className="eyebrow !text-base">Standby</span>
      </div>
      <div className="mt-6 min-h-[5.5rem]">
        {known ? (
          <>
            <div className="stat-number">
              {on ? <CountUp to={loss} decimals={1} /> : 0}
              <span className="text-[0.5em] font-semibold">% a month</span>
            </div>
            <div className="mt-2 text-sm muted">charge lost in storage</div>
          </>
        ) : (
          <>
            <div className="stat-number !text-[2.25rem]">Ready when you are</div>
            <div className="mt-3"><Tbc>Storage figure to be confirmed</Tbc></div>
          </>
        )}
      </div>
      <svg viewBox="0 0 240 110" className="mt-6 w-full" role="img" aria-label={known ? `Charge falls by about ${loss}% a month in storage` : "Charge held over twelve months in storage"}>
        {[20, 55, 90].map((y) => (
          <line key={y} x1="12" x2="228" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.14" strokeDasharray="2 4" />
        ))}
        <path
          d={path}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={known ? "none" : "4 6"}
          pathLength={1}
          style={{ strokeDasharray: known ? 1 : undefined, strokeDashoffset: on ? 0 : 1, transition: "stroke-dashoffset 1.6s ease-out", opacity: known ? 1 : 0.55 }}
        />
        {[0, 3, 6, 9, 12].map((m, i) => (
          <rect
            key={m}
            x={12 + (m / 12) * 216 - 3}
            y={20 + (yEnd - 20) * (m / 12) - 3}
            width="6"
            height="6"
            fill="var(--accent)"
            style={{ opacity: on ? 1 : 0, transition: "opacity .4s", transitionDelay: `${i * 320}ms` }}
          />
        ))}
        <text x="12" y="106" fontSize="9" fill="currentColor" opacity=".6">Now</text>
        <text x="228" y="106" fontSize="9" fill="currentColor" opacity=".6" textAnchor="end">12 months in storage</text>
      </svg>
    </div>
  );
}

export default function Infographics() {
  const [ref, on] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="mt-14 grid gap-5 text-left md:grid-cols-3">
      <Sound on={on} />
      <Clean on={on} />
      <Ready on={on} />
    </div>
  );
}
