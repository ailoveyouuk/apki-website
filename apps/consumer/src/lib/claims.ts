// Figures behind the "Quiet. Clean. Ready when you are." infographics.
// Never put an invented number in here; each value says where it came from.
// Every benchmark shown on the site is listed in `sources` with a link, and the
// page prints those links under the card that uses them.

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
  // Product specification.
  capacityWh: 2220,
  ratedPowerW: 2000,
  weightKg: 18.9,
  // The site's runtime examples assume about 2,000Wh is usable.
  usableWh: 2000,
};

// Reference sounds for the simulated noise meter. General published figures,
// not APKI claims. dB(A) = A-weighted decibels.
export const noiseReferences = {
  // A typical PC is about 30 to 45 dB(A) (Tom's Hardware sound-level scale).
  // The meter draws the fan state at 38, the middle of that range, as a
  // depiction only; the label shows the range, not a measured APKI figure.
  computerFan: { label: "APKI, active cooling", db: 38, note: "Active cooling, as quiet as a standard computer fan (about 30 to 45 dB(A))" },
  // Normal conversation: 60 dB (CDC/NIOSH "Noise Levels by Decibels").
  conversation: { label: "Normal conversation", db: 60, note: "about 60 dB(A)" },
  // Conventional (open-frame) petrol generators run about 65 to 85 dB(A) at
  // 7 m (dBSkeptic review of published figures; Bluetti and RV Electricity
  // give 68 to 80). Drawn at 75, the middle of that range. Premium inverter
  // generators are quieter: Honda EU2200i is 57 dB(A) at rated load, 7 m.
  generator: { label: "Petrol generator", db: 75, note: "typically 65 to 85 dB(A) at 7 m" },
};

// Weight comparison (kg).
export const weightReferences = {
  // Honda EU2200i (1,800W rated, 2,200W max inverter generator), Honda
  // specification: dry 21.1 kg, wet (oil and a full 3.6 L tank) 24.04 kg.
  generatorDryKg: 21.1,
  generatorWetKg: 24.04,
  // Manufacturer-published weights of eight 2kWh-class portable power
  // stations (2,000 to 2,074Wh), 2024 to 2026. Brands are deliberately not shown
  // on the site; the model list is kept in the project notes.
  competitorKg: [16.2, 17.9, 18.9, 19.5, 23.0, 24.2, 27.9, 28.3],
};
export const competitorAvgKg =
  Math.round((weightReferences.competitorKg.reduce((a, b) => a + b, 0) / weightReferences.competitorKg.length) * 10) / 10;

// Emissions comparison (grams of CO2).
// Petrol: 8,887 g CO2 per US gallon (EPA) = about 2,348 g per litre.
// Honda EU2200i: 3.6 L tank; 3.2 h at 1,800W rated load (5.76 kWh) and
// 8.1 h at quarter load, 450W (3.645 kWh). That is 1.60 and 1.01 kWh per litre,
// so about 1,468 g CO2/kWh at rated load and 2,319 g at quarter load.
export const emissions = {
  gramsPerLitrePetrol: 2348,
  genGramsPerKwhLow: 1468,
  genGramsPerKwhHigh: 2319,
  apkiGramsAtPointOfUse: 0,
};

export type Source = { label: string; href: string };

// Sources printed on the page.
export const sources = {
  capacity: [
    { label: "Ofgem, typical household electricity use, 2026", href: "https://www.ofgem.gov.uk/sites/default/files/2026-06/Summary-of-changes-to-energy-price-cap-1-July-to-30-September-2026-revised-TDCV.pdf" },
    { label: "DeWalt, 1,500W circular saw", href: "https://www.dewalt.co.uk/product/dwe5615-gb/1500w-190mm-circular-saw" },
    { label: "National Energy Action, appliance power ratings", href: "https://www.nea.org.uk/?p=45994" },
  ],
  weight: [
    { label: "Honda EU22i generator specification (21.1 kg dry)", href: "https://honda.co.uk/content/dam/local/uk/brochures/industrial/EU22i%20Generator%20Launch%20Leaflet.pdf" },
    { label: "Honda EU2200i technical specifications (24.04 kg wet)", href: "https://hondanews.com/en-US/power-equipment/releases/release-60f8b86b82a14607a3e13e208c572efc-honda-eu2200i-super-quiet-series-generator-technical-specifications" },
  ] as Source[],
  noise: [
    { label: "CDC/NIOSH, Noise Levels by Decibels", href: "https://stacks.cdc.gov/view/cdc/78630" },
    { label: "Tom's Hardware, PC noise scale", href: "https://www.tomshardware.com/reviews/cpus-finally-make-pcs-faster-quieter,1678-2.html" },
    { label: "dBSkeptic, generator noise data", href: "https://dbskeptic.com/quiet-generators/quietest-generator/" },
    { label: "Honda EU2200i, 57 dB(A) at rated load", href: "https://direct.powerequipment.honda.com/generators/models/eb2200i" },
  ] as Source[],
  emissions: [
    { label: "US EPA, CO2 per gallon of petrol", href: "https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle" },
    { label: "Honda EU2200i, fuel and run-time specification", href: "https://direct.powerequipment.honda.com/generators/models/eu2200i" },
    { label: "DESNZ, UK greenhouse gas conversion factors", href: "https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2025" },
  ] as Source[],
  standby: [] as Source[],
};
