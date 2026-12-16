// Figures behind the "Quiet. Clean. Ready when you are." infographics.
// Never put an invented number in here; each value says where it came from.

// Supplied by Alan (APKI), 16 Dec 2026.
export const apki = {
  // The unit is silent in use. No measured dB(A) figure exists yet, so the
  // meter shows "silent" and never a number for the APKI.
  silentInUse: true,
  // Share of the charge lost after 12 months in standby, in percent.
  standbyLossPctAfter12Months: 1,
};

// Reference sounds for the simulated noise meter. General published figures,
// not APKI claims. dB(A) = A-weighted decibels.
export const noiseReferences = {
  // Typical normal conversation: about 60 dB(A) (Caltrans, TechTarget; other
  // sources give 55 to 70).
  conversation: { label: "Normal conversation", db: 60, note: "about 60 dB(A)" },
  // Conventional portable petrol generator at full load, measured at 7 m:
  // about 80 dB(A). Quiet inverter generators are about 59 dB(A) at 7 m on a
  // quarter load (Briggs & Stratton P2000).
  generator: { label: "Petrol generator", db: 80, note: "about 80 dB(A) at 7 m" },
};
