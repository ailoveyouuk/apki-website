// Figures behind the "Quiet. Clean. Ready when you are." infographics.
// Never put an invented number in here; each value says where it came from.

// Supplied by Alan (APKI), 16 Dec 2026.
export const apki = {
  // Silent in everyday use. No measured dB(A) figure exists yet, so the meter
  // never shows a number for the APKI itself.
  silentInEverydayUse: true,
  // A fan switches on automatically only under short, heavy loads (for example
  // a kettle) and switches off again on lighter loads. Alan: its noise is the
  // same as a standard computer fan.
  fanOnlyUnderShortHeavyLoad: true,
  // Share of the charge lost after 12 months in standby, in percent.
  standbyLossPctAfter12Months: 1,
};

// Reference sounds for the simulated noise meter. General published figures,
// not APKI claims. dB(A) = A-weighted decibels.
export const noiseReferences = {
  // A typical PC is about 30 to 45 dB(A) (Tom's Hardware sound-level scale).
  // The meter draws the fan state at 38, the middle of that range, as a
  // depiction only; the label shows the range, not a measured APKI figure.
  computerFan: { label: "APKI, active cooling", db: 38, note: "Active cooling, as quiet as a standard computer fan (about 30 to 45 dB(A))" },
  // Typical normal conversation: about 60 dB(A) (Caltrans, TechTarget; other
  // sources give 55 to 70).
  conversation: { label: "Normal conversation", db: 60, note: "about 60 dB(A)" },
  // Conventional portable petrol generator at full load, measured at 7 m:
  // about 80 dB(A). Quiet inverter generators are about 59 dB(A) at 7 m on a
  // quarter load (Briggs & Stratton P2000).
  generator: { label: "Petrol generator", db: 80, note: "about 80 dB(A) at 7 m" },
};
