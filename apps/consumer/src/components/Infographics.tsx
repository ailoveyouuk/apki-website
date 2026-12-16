"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import PixelIcon, { SPEAKER, LEAF, BATTERY, NOFUMES, BOLT, WEIGHT, CLOCK, HOUSE, TOOLS } from "@/components/PixelIcon";
import CountUp from "@/components/CountUp";
import { apki, noiseReferences, weightReferences, competitorAvgKg, competitorAvgKgPerKwh, emissions, sources, type Source } from "@/lib/claims";

const SCALE_MIN = 30;
const SCALE_MAX = 90;
const BLOCKS = 24;

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => setOn(e[0].isIntersecting), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

function Sources({ items, note }: { items: Source[]; note?: string }) {
  return (
    <p className="mt-4 text-xs leading-relaxed muted">
      {note ? <>{note} </> : null}
      {items.length > 0 ? (
        <>
          Sources:{" "}
          {items.map((x, i) => (
            <span key={x.href}>
              <a href={x.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {x.label}
              </a>
              {i < items.length - 1 ? "; " : "."}
            </span>
          ))}
        </>
      ) : null}
    </p>
  );
}

/* Shared landscape card: text on the left, the moving graphic on the right. */
function Stage({
  icon,
  eyebrow,
  on,
  stageRef,
  text,
  children,
}: {
  icon: string[];
  eyebrow: string;
  on: boolean;
  stageRef: React.RefObject<HTMLDivElement | null>;
  text: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      ref={stageRef}
      className="card-alt grid items-center gap-8 !p-8 text-left transition-transform duration-700 ease-out lg:min-h-[min(30rem,72svh)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:!p-12"
      style={{ transform: on ? "none" : "translateY(18px) scale(0.985)" }}
    >
      <div>
        <div className="flex items-center gap-3 accent-text">
          <PixelIcon bitmap={icon} className="h-8 w-8" />
          <span className="eyebrow !text-base">{eyebrow}</span>
        </div>
        {text}
      </div>
      <div>{children}</div>
    </div>
  );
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

function Sound() {
  const [stageRef, on] = useInView<HTMLDivElement>();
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
    <Stage
      icon={SPEAKER}
      eyebrow="Sound"
      on={on}
      stageRef={stageRef}
      text={
        <>
          <div className="stat-number mt-6 !text-[2.5rem] lg:!text-[3.25rem]">Quiet operation</div>
          <p className="mt-3 text-base text-body lg:text-lg">Quieter than a conversation and far quieter than a generator.</p>
          <p className="mt-2 text-xs muted">Active cooling runs only under short, heavy loads such as a 2,000W kettle.</p>
          <p className="sr-only">
            The APKI 2200Li is quiet in operation and silent in everyday use. Active cooling switches on automatically only for short, heavy loads such as a 2,000W kettle, and is as quiet as a standard computer fan, about 30 to 45 dB(A). For comparison, normal conversation is about 60 dB(A) and a petrol generator is about 70 dB(A) measured at 7 metres.
          </p>
        </>
      }
    >
      <div aria-hidden="true">
        <div className="flex gap-[4px]">
          {Array.from({ length: BLOCKS }).map((_, i) => (
            <span
              key={i}
              className="h-14 flex-1 rounded-[4px] transition-[background-color,opacity] duration-300 lg:h-24"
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
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-xl font-semibold ink lg:text-2xl">{src.label}</span>
          <span className="rounded-full border hairline px-3 py-0.5 text-xs">{level}</span>
        </div>
        <div className="mt-1 text-sm muted lg:text-base">{src.note}</div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose a sound to compare">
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
      <Sources items={sources.noise} note="Simulated meter, not a live recording. Generator: average of five manufacturers' published figures for 3 to 3.6 kW open-frame models (66 to 76 dB(A) at about 7 m; there is no industry test standard). Quieter premium inverter generators exist (one is rated 57 dB(A))." />
    </Stage>
  );
}

const fmt = (n: number) => n.toLocaleString("en-GB");

/* Capacity and power: what 2,220Wh and 2,000W do in real work. */
function Power() {
  const [stageRef, on] = useInView<HTMLDivElement>();
  const kwhPerDay = 2500 / 365; // Ofgem medium household, from 1 July 2026
  const share = Math.round((apki.capacityWh / 1000 / kwhPerDay) * 100);
  const sawMin = Math.round((apki.usableWh / 1500) * 60);
  const laptopH = Math.round(apki.usableWh / 50);
  const mah = Math.round((apki.capacityWh / apki.mahBasisVolts) * 1000);
  const ah12 = Math.round(apki.capacityWh / 12);
  const loads = [
    { label: "Circular saw", w: 1500, colour: "var(--accent)" },
    { label: "Laptop", w: 50, colour: "#01233F" },
    { label: "Wi-Fi router", w: 10, colour: "#ACAB0F" },
  ];
  const used = loads.reduce((a, l) => a + l.w, 0);
  const spare = apki.ratedPowerW - used;
  return (
    <Stage
      icon={BOLT}
      eyebrow="Capacity and power"
      on={on}
      stageRef={stageRef}
      text={
        <>
          <div className="stat-number mt-6 !text-[2.75rem] lg:!text-[4.25rem]">
            {on ? <CountUp to={apki.capacityWh} group /> : 0}
            <span className="text-[0.5em] font-semibold"> Wh</span>
          </div>
          <p className="mt-2 text-base text-body lg:text-lg">
            About {share}% of a typical UK home&apos;s daily electricity, in one carryable unit.
          </p>
          <p className="mt-2 text-sm text-body lg:text-base">
            <span className="ink font-semibold">{fmt(mah)} mAh</span> at {apki.mahBasisVolts}V, the power bank rating, or <span className="ink font-semibold">{ah12} Ah</span> at 12V.
          </p>
          <ul className="mt-5 grid gap-3 text-sm text-body lg:text-base">
            {[
              { icon: TOOLS, text: `About ${sawMin} minutes of continuous sawing with a 1,500W circular saw` },
              { icon: CLOCK, text: `About ${laptopH} hours of laptop use at 50W` },
              { icon: HOUSE, text: `A typical UK home uses about ${kwhPerDay.toFixed(1)} kWh a day` },
            ].map((r) => (
              <li key={r.text} className="flex items-start gap-3">
                <PixelIcon bitmap={r.icon} className="mt-0.5 h-6 w-6 shrink-0 accent-text" />
                <span>{r.text}</span>
              </li>
            ))}
          </ul>
        </>
      }
    >
      <div
        role="img"
        aria-label={`${apki.ratedPowerW} watts of continuous power runs a 1,500 watt circular saw, a 50 watt laptop and a 10 watt router together, with ${spare} watts to spare.`}
      >
        <div className="stat-number !text-[2.5rem] lg:!text-[3.25rem]">
          {on ? <CountUp to={apki.ratedPowerW} group /> : 0}
          <span className="text-[0.5em] font-semibold"> W</span>
          <span className="ml-3 text-base font-medium tracking-normal muted lg:text-lg">pure sine wave, continuous</span>
        </div>
        <div className="mt-5 flex h-14 w-full overflow-hidden rounded-2xl lg:h-20" style={{ background: "color-mix(in srgb, var(--ink) 10%, transparent)" }}>
          {loads.map((l, i) => (
            <div
              key={l.label}
              className="h-full transition-[width] duration-1000 ease-out"
              style={{ width: on ? `${(l.w / apki.ratedPowerW) * 100}%` : "0%", background: l.colour, transitionDelay: `${300 + i * 500}ms` }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs muted">
          <span>0 W</span>
          <span>{fmt(apki.ratedPowerW)} W</span>
        </div>
        <ul className="mt-5 grid gap-2 text-sm text-body lg:text-base">
          {loads.map((l) => (
            <li key={l.label} className="flex items-center gap-3">
              <span className="h-3 w-3 shrink-0 rounded-[3px]" style={{ background: l.colour }} />
              <span className="ink font-medium">{l.label}</span>
              <span className="ml-auto muted">{fmt(l.w)} W</span>
            </li>
          ))}
          <li className="flex items-center gap-3">
            <span className="h-3 w-3 shrink-0 rounded-[3px] border hairline" />
            <span className="ink font-medium">Still spare</span>
            <span className="ml-auto muted">{fmt(spare)} W</span>
          </li>
        </ul>
      </div>
      <Sources
        items={sources.capacity}
        note={`Approximate; assumes about ${fmt(apki.usableWh)}Wh usable. mAh and Ah are the Wh figure divided by the voltage; a different voltage gives a different number. Typical household use is Ofgem's 2,500 kWh a year (medium). Power tool ratings vary by model.`}
      />
    </Stage>
  );
}

/* Weight: against a petrol generator and the average like-for-like electric unit. */
function Weight() {
  const [stageRef, on] = useInView<HTMLDivElement>();
  const { generatorDryKg, generatorWetKg, competitors } = weightReferences;
  const max = 55;
  const lighterThanAvg = Math.round((1 - apki.weightKg / competitorAvgKg) * 100);
  const lighterThanGen = Math.round((1 - apki.weightKg / generatorWetKg) * 100);
  const lo = Math.min(...competitors.map((c) => c.kg));
  const hi = Math.max(...competitors.map((c) => c.kg));
  const kgPerKwh = Math.round((apki.weightKg / (apki.capacityWh / 1000)) * 10) / 10;
  const rows = [
    { label: "APKI 2200Li", value: apki.weightKg, note: `${kgPerKwh} kg for every kWh stored`, colour: "var(--accent)" },
    { label: "Petrol generator, same output class", value: generatorDryKg, extra: generatorWetKg - generatorDryKg, note: `${generatorDryKg} kg dry, ${generatorWetKg.toFixed(1)} kg with oil and a full tank`, colour: "#C0392B" },
    { label: "Average electric unit, same capacity or more", value: competitorAvgKg, note: `Average of ${competitors.length} units; range ${lo} to ${hi} kg; ${competitorAvgKgPerKwh} kg for every kWh stored`, colour: "#01233F" },
  ];
  return (
    <Stage
      icon={WEIGHT}
      eyebrow="Weight"
      on={on}
      stageRef={stageRef}
      text={
        <>
          <div className="stat-number mt-6 lg:!text-[5rem]">
            {on ? <CountUp to={apki.weightKg} decimals={1} /> : "0.0"}
            <span className="text-[0.5em] font-semibold"> kg</span>
          </div>
          <p className="mt-3 text-base text-body lg:text-lg">
            {lighterThanGen}% lighter than a petrol generator with a full tank, and {lighterThanAvg}% lighter than the average electric unit with at least the same capacity and output.
          </p>
        </>
      }
    >
      <div
        role="img"
        aria-label={`Weight comparison. APKI 2200Li ${apki.weightKg} kilograms. Petrol generator ${generatorDryKg} kilograms dry, ${generatorWetKg.toFixed(1)} with a full tank. Average electric unit with at least the same capacity and output ${competitorAvgKg} kilograms.`}
        className="grid gap-6"
      >
        {rows.map((r, i) => (
          <div key={r.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm lg:text-base">
              <span className="ink font-semibold">{r.label}</span>
              <span className="ink font-semibold">{r.value.toFixed(1)} kg</span>
            </div>
            <div className="mt-2 flex h-9 overflow-hidden rounded-xl lg:h-12" style={{ background: "color-mix(in srgb, var(--ink) 10%, transparent)" }}>
              <div
                className="h-full transition-[width] duration-1000 ease-out"
                style={{ width: on ? `${(r.value / max) * 100}%` : "0%", background: r.colour, transitionDelay: `${300 + i * 400}ms` }}
              />
              {r.extra ? (
                <div
                  className="h-full transition-[width] duration-1000 ease-out"
                  style={{
                    width: on ? `${(r.extra / max) * 100}%` : "0%",
                    background: `repeating-linear-gradient(45deg, ${r.colour} 0 4px, transparent 4px 8px)`,
                    transitionDelay: `${900 + i * 400}ms`,
                  }}
                />
              ) : null}
            </div>
            {r.note ? <div className="mt-1 text-xs muted">{r.note}</div> : null}
          </div>
        ))}
      </div>
      <Sources
        items={sources.weight}
        note={`Electric units: average of the manufacturer-published weights of ${competitors.length} portable power stations with at least 2,220Wh and 2,000W continuous output (2.6 to 4.1 kWh), brands not shown. Generator: a 1,800W rated, 2,200W max inverter generator.`}
      />
    </Stage>
  );
}

/* Emissions: zero at the point of use, against a petrol generator. */
function Clean() {
  const [stageRef, on] = useInView<HTMLDivElement>();
  const lo = Math.round(emissions.genGramsPerKwhLow / 10) * 10; // shown as rounded estimates
  const hi = Math.round(emissions.genGramsPerKwhHigh / 10) * 10;
  const kwh = apki.capacityWh / 1000;
  const chargeLoKg = ((lo * kwh) / 1000).toFixed(1);
  const chargeHiKg = ((hi * kwh) / 1000).toFixed(1);
  const max = 2500;
  return (
    <Stage
      icon={LEAF}
      eyebrow="Emissions"
      on={on}
      stageRef={stageRef}
      text={
        <>
          <div className="stat-number mt-6 lg:!text-[5rem]">
            {on ? <CountUp to={0} /> : 0}
            <span className="text-[0.5em] font-semibold"> g</span>
          </div>
          <p className="mt-3 text-base text-body lg:text-lg">of CO2 at the point of use, with no fumes, no fuel and no engine.</p>
          <p className="mt-2 text-xs muted">
            A petrol generator emits about {fmt(lo)} to {fmt(hi)} g of CO2 for every kWh it delivers. Charge your APKI from solar panels and there are no emissions at all.
          </p>
        </>
      }
    >
      <div
        role="img"
        aria-label={`CO2 per kilowatt-hour delivered. Petrol generator about ${lo} to ${hi} grams. APKI 2200Li zero grams at the point of use. One full ${kwh} kilowatt-hour charge from a generator is about ${chargeLoKg} to ${chargeHiKg} kilograms of CO2.`}
      >
        <div className="text-xs font-semibold uppercase tracking-wider muted">Grams of CO2 per kWh delivered</div>
        <div className="mt-4 grid gap-5">
          <div>
            <div className="flex justify-between text-sm lg:text-base">
              <span className="ink font-semibold">Petrol generator</span>
              <span className="ink font-semibold">about {fmt(lo)} to {fmt(hi)} g</span>
            </div>
            <div className="mt-2 flex h-9 overflow-hidden rounded-xl lg:h-12" style={{ background: "color-mix(in srgb, var(--ink) 10%, transparent)" }}>
              <div className="h-full transition-[width] duration-1000 ease-out" style={{ width: on ? `${(lo / max) * 100}%` : "0%", background: "#C0392B", transitionDelay: "300ms" }} />
              <div
                className="h-full transition-[width] duration-1000 ease-out"
                style={{ width: on ? `${((hi - lo) / max) * 100}%` : "0%", background: "repeating-linear-gradient(45deg, #C0392B 0 4px, transparent 4px 8px)", transitionDelay: "1100ms" }}
              />
            </div>
            <div className="mt-1 text-xs muted">Full load to quarter load, for an efficient inverter generator; others are worse.</div>
          </div>
          <div>
            <div className="flex justify-between text-sm lg:text-base">
              <span className="ink font-semibold">APKI 2200Li</span>
              <span className="ink font-semibold">0 g</span>
            </div>
            <div className="mt-2 h-9 rounded-xl lg:h-12" style={{ background: "color-mix(in srgb, var(--ink) 10%, transparent)" }}>
              <div className="h-full rounded-xl transition-[width] duration-700 ease-out" style={{ width: on ? "6px" : "0px", background: "var(--accent)", transitionDelay: "700ms" }} />
            </div>
            <div className="mt-1 text-xs muted">Nothing is burned, so nothing is emitted where you use it.</div>
          </div>
        </div>
        <div className="mt-6 rounded-2xl border hairline px-4 py-3 text-sm text-body lg:text-base">
          One full {kwh} kWh charge from a generator: about <span className="ink font-semibold">{chargeLoKg} to {chargeHiKg} kg</span> of CO2. From the APKI at the point of use: <span className="ink font-semibold">0 g</span>.
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs lg:text-sm">
          {[
            { icon: NOFUMES, label: "No fumes" },
            { icon: BOLT, label: "No fuel" },
            { icon: BATTERY, label: "No engine" },
          ].map((c) => (
            <li key={c.label} className="flex items-center gap-2 rounded-full border hairline px-3 py-1.5">
              <PixelIcon bitmap={c.icon} className="h-4 w-4 accent-text" />
              <span className="ink font-medium">{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <Sources
        items={sources.emissions}
        note="Our calculation: petrol at 2,348 g CO2 per litre, and the generator's published tank size and run times at full and quarter load (1,800W and 450W)."
      />
    </Stage>
  );
}

/* Standby: 99% of the charge is kept after 12 months; the last pixel pulses. */
function Ready() {
  const [stageRef, on] = useInView<HTMLDivElement>();
  const loss = apki.standbyLossPctAfter12Months;
  const kept = 100 - loss;
  return (
    <Stage
      icon={BATTERY}
      eyebrow="Standby"
      on={on}
      stageRef={stageRef}
      text={
        <>
          <div className="stat-number mt-6 lg:!text-[5rem]">
            {on ? <CountUp to={kept} /> : 0}
            <span className="text-[0.5em] font-semibold">%</span>
          </div>
          <p className="mt-3 text-base text-body lg:text-lg">charge retention after 12 months in standby.</p>
          <p className="mt-2 text-xs muted">Only {loss}% is lost in a year, so it is ready when you need it.</p>
        </>
      }
    >
      <div
        className="grid grid-cols-10 gap-[4px] lg:grid-cols-[repeat(25,minmax(0,1fr))]"
        role="img"
        aria-label={`After 12 months in standby, ${kept} percent of the charge is retained. ${loss} percent is lost.`}
      >
        {Array.from({ length: 100 }).map((_, i) => {
          const lost = i >= kept;
          const delay = i * 14 + (lost ? 500 : 0);
          return (
            <span
              key={i}
              className={`aspect-square rounded-[3px] transition-all duration-500 ${lost && on ? "pixel-lost" : ""}`}
              style={{
                background: "var(--accent)",
                opacity: on ? 1 : 0.2,
                transitionDelay: `${delay}ms`,
                animationDelay: lost ? `${delay + 700}ms` : undefined,
                animationFillMode: lost ? "backwards" : undefined,
              }}
            />
          );
        })}
      </div>
      <div className="mt-3 flex justify-between text-xs muted lg:text-sm">
        <span>Fully charged</span>
        <span>After 12 months in standby</span>
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs muted lg:text-sm">
        <span className="inline-block h-3 w-3 rounded-[3px]" style={{ background: "var(--accent)" }} /> {kept} squares: charge kept
        <span className="pixel-lost ml-3 inline-block h-3 w-3 rounded-[3px]" style={{ background: "var(--accent)" }} /> 1 square (pulsing): the {loss}% lost
      </p>
      <Sources items={sources.standby} note="Figure from the APKI product specification." />
    </Stage>
  );
}

export default function Infographics() {
  return (
    <div className="mt-14 flex flex-col gap-6 text-left lg:gap-10">
      <Power />
      <Weight />
      <Sound />
      <Clean />
      <Ready />
    </div>
  );
}
