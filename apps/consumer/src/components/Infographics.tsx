"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import PixelIcon, { SPEAKER, LEAF, BATTERY, NOFUMES, BOLT } from "@/components/PixelIcon";
import CountUp from "@/components/CountUp";
import { apki, noiseReferences } from "@/lib/claims";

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

/* Sound: a simulated noise meter (green, amber, red) comparing the APKI with
   a conversation and a petrol generator. */
const SOURCES = [
  { key: "apki", label: "APKI, everyday", db: null as number | null, note: "Silent in everyday use" },
  { key: "fan", label: noiseReferences.computerFan.label, db: noiseReferences.computerFan.db as number | null, note: noiseReferences.computerFan.note },
  { key: "talk", label: noiseReferences.conversation.label, db: noiseReferences.conversation.db, note: noiseReferences.conversation.note },
  { key: "gen", label: noiseReferences.generator.label, db: noiseReferences.generator.db, note: noiseReferences.generator.note },
];

function segColour(i: number) {
  const top = SCALE_MIN + (i + 1) * ((SCALE_MAX - SCALE_MIN) / BLOCKS);
  if (top <= 60) return "#28730A"; // green: up to a conversation
  if (top <= 72.5) return "#D98E04"; // amber
  return "#C0392B"; // red
}

function Sound({ on }: { on: boolean }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [jitter, setJitter] = useState(0);
  const reduced = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  useEffect(() => {
    if (!on || paused || reduced) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % SOURCES.length), 3200);
    return () => window.clearInterval(t);
  }, [on, paused, reduced]);
  useEffect(() => {
    if (!on || reduced) return;
    const t = window.setInterval(() => setJitter(Math.round(Math.random() * 2 - 1)), 230);
    return () => window.clearInterval(t);
  }, [on, reduced]);

  const src = SOURCES[idx];
  const base = src.db === null ? 1 : Math.round(((src.db - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * BLOCKS);
  const fill = on ? Math.max(1, Math.min(BLOCKS, base + (src.db === null ? 0 : jitter))) : 0;
  const level = src.db === null || src.db < 60 ? "Quiet" : src.db <= 60 ? "Moderate" : "Loud";

  return (
    <div className="card-alt h-full !p-8 text-left">
      <div className="flex items-center gap-3 accent-text">
        <PixelIcon bitmap={SPEAKER} className="h-8 w-8" />
        <span className="eyebrow !text-base">Sound</span>
      </div>
      <div className="mt-6 min-h-[5.5rem]">
        <div className="stat-number !text-[2.25rem]">Quiet operation</div>
        <div className="mt-2 text-sm muted">Quieter than a conversation and far quieter than a generator.</div>
        <div className="mt-1 text-xs muted">Active cooling runs only under short, heavy loads such as a kettle.</div>
      </div>
      <p className="sr-only">
        The APKI 2200Li is quiet in operation and silent in everyday use. Active cooling switches on automatically only for short, heavy loads such as a kettle, and is as quiet as a standard computer fan, about 30 to 45 dB(A). For comparison, normal conversation is about 60 dB(A) and a petrol generator is about 80 dB(A) measured at 7 metres.
      </p>

      <div className="mt-6" aria-hidden="true">
        <div className="flex gap-[3px]">
          {Array.from({ length: BLOCKS }).map((_, i) => (
            <span
              key={i}
              className="h-8 flex-1 rounded-[3px] transition-[background-color,opacity] duration-300"
              style={{
                background: i < fill ? segColour(i) : "color-mix(in srgb, var(--ink) 12%, transparent)",
                opacity: i < fill ? 1 : 0.9,
              }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs muted">
          <span>30</span>
          <span>60</span>
          <span>90 dB(A)</span>
        </div>
      </div>

      <div className="mt-4 text-sm" aria-hidden="true">
        <div className="font-semibold ink">{src.label}</div>
        <div className="mt-1 flex flex-wrap items-center gap-2 muted">
          <span>{src.note}</span>
          <span className="rounded-full border hairline px-2 py-0.5 text-xs">{level}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a sound to compare">
        {SOURCES.map((x, i) => (
          <button
            key={x.key}
            type="button"
            aria-pressed={i === idx}
            onClick={() => {
              setIdx(i);
              setPaused(true);
            }}
            className={`rounded-full border hairline px-3 py-1.5 text-xs font-medium transition-colors ${i === idx ? "border-[#28730A] bg-[#28730A] text-white" : "ink"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs muted">Simulated meter, not a live recording. Reference levels are typical published figures.</p>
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

/* Storage: 1% of charge lost after 12 months in standby, as 100 pixel squares. */
function Ready({ on }: { on: boolean }) {
  const loss = apki.standbyLossPctAfter12Months;
  const kept = 100 - loss;
  return (
    <div className="card-alt h-full !p-8 text-left">
      <div className="flex items-center gap-3 accent-text">
        <PixelIcon bitmap={BATTERY} className="h-8 w-8" />
        <span className="eyebrow !text-base">Standby</span>
      </div>
      <div className="mt-6 min-h-[5.5rem]">
        <div className="stat-number">
          {on ? <CountUp to={loss} /> : 0}
          <span className="text-[0.5em] font-semibold">%</span>
        </div>
        <div className="mt-2 text-sm muted">of charge lost after 12 months in standby</div>
      </div>
      <div
        className="mt-6 grid max-w-[15rem] grid-cols-10 gap-[3px]"
        role="img"
        aria-label={`After 12 months in standby, ${kept} percent of the charge remains. ${loss} percent is lost.`}
      >
        {Array.from({ length: 100 }).map((_, i) => {
          const lost = i >= kept;
          return (
            <span
              key={i}
              className="aspect-square rounded-[3px] transition-all duration-700"
              style={{
                background: lost && on ? "color-mix(in srgb, var(--ink) 14%, transparent)" : "var(--accent)",
                opacity: on ? 1 : 0.25,
                transitionDelay: `${(i % 10) * 40 + Math.floor(i / 10) * 55 + (lost ? 900 : 0)}ms`,
              }}
            />
          );
        })}
      </div>
      <div className="mt-3 flex justify-between text-xs muted">
        <span>Fully charged</span>
        <span>{kept}% remains after 12 months</span>
      </div>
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
