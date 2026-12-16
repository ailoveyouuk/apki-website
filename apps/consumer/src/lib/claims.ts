// Figures behind the "Quiet. Clean. Ready when you are." infographics.
//
// null means "not yet measured": the infographic then shows a clear
// "figure to be confirmed" state and NEVER an invented number. Fill these in
// from a real test or the cell/BMS datasheet, then redeploy.
export const measured = {
  // Sound level of the unit in use, in dB(A), and how it was measured.
  noiseDbA: null as number | null,
  noiseCondition: "at 1 metre, under load",
  // Charge lost in storage, in percent per month.
  selfDischargePctPerMonth: null as number | null,
};

// Typical everyday reference sounds for the dB scale. General reference values,
// not APKI claims.
export const noiseReferences = [
  { label: "Whisper", db: 30 },
  { label: "Quiet library", db: 40 },
  { label: "Conversation", db: 60 },
  { label: "Vacuum cleaner", db: 70 },
  { label: "Petrol generator", db: 80 },
];
