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
  // mAh depends on voltage. 3.7V is the basis power banks quote; 12V gives Ah.
  mahBasisVolts: 3.7,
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
  // Average of five manufacturers' published figures for 3 to 3.6 kW
  // conventional (open-frame) petrol generators, at about 7 m (23 ft):
  // Champion CPG4000E1 68, Hyundai HY3800LEK-2 70, Pramac E3250 66,
  // Multiquip GA36HRNC2 76 (at 23 ft), Westinghouse WGen3600 69. Mean 69.8,
  // shown as 70. There is no industry test standard, so conditions vary.
  // Premium inverter generators are quieter: Honda EU2200i is 57 dB(A) at
  // rated load, 7 m.
  generator: { label: "Petrol generator", db: 70, note: "average of five manufacturers' published figures, about 70 dB(A) at 7 m" },
};

// Weight comparison (kg).
export const weightReferences = {
  // Honda EU2200i (1,800W rated, 2,200W max inverter generator), Honda
  // specification: dry 21.1 kg, wet (oil and a full 3.6 L tank) 24.04 kg.
  generatorDryKg: 21.1,
  generatorWetKg: 24.04,
  // Like-for-like electric units: only portable power stations with at least
  // the APKI's capacity (2,220Wh) and continuous output (2,000W), from
  // manufacturer-published specifications. Brands are not shown on the site;
  // the model list is in the project notes. None is lighter than the APKI.
  // [kg, kWh]: Anker F2600 31.6, 2.560; Jackery 3000 Pro 29.0, 3.024;
  // Jackery 3000 v2 27.0, 3.072; Bluetti Elite 300 26.3, 3.014;
  // Anker F3000 41.5, 3.072; EcoFlow DELTA Pro 3 51.5, 4.096.
  competitors: [
    { kg: 31.6, kwh: 2.56 },
    { kg: 29.0, kwh: 3.024 },
    { kg: 27.0, kwh: 3.072 },
    { kg: 26.3, kwh: 3.014 },
    { kg: 41.5, kwh: 3.072 },
    { kg: 51.5, kwh: 4.096 },
  ],
};
const comp = weightReferences.competitors;
export const competitorAvgKg = Math.round((comp.reduce((a, c) => a + c.kg, 0) / comp.length) * 10) / 10;
export const competitorAvgKgPerKwh = Math.round((comp.reduce((a, c) => a + c.kg / c.kwh, 0) / comp.length) * 10) / 10;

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
    { label: "Electric unit specification 1 (2,560Wh)", href: "https://www.ankersolix.com/au/products//f2600" },
    { label: "2 (3,024Wh)", href: "https://www.jackery.com/pages/solar-generator-3000-pro-event" },
    { label: "3 (3,072Wh)", href: "https://www.lowes.com/pd/Jackery-Jackery-Explorer-3000-v2-Portable-Power-Station/5016164809" },
    { label: "4 (3,014Wh)", href: "https://checkout.bluettipower.eu/products/elite-300-portable-power-station-uk-plug" },
    { label: "5 (3,072Wh)", href: "https://www.ankersolix.com/ca/f3000" },
    { label: "6 (4,096Wh)", href: "https://www.123elec.com/media/wysiwyg/telechargement/document/DP3+EB%20Techsheet.pdf" },
  ] as Source[],
  noise: [
    { label: "CDC/NIOSH, Noise Levels by Decibels (conversation)", href: "https://stacks.cdc.gov/view/cdc/78630" },
    { label: "Tom's Hardware, PC noise scale (computer fan)", href: "https://www.tomshardware.com/reviews/cpus-finally-make-pcs-faster-quieter,1678-2.html" },
    { label: "Champion CPG4000E1 (68)", href: "https://cdn.shopify.com/s/files/1/0619/6428/8220/files/Champion-CPG4000E1-Brochure.pdf" },
    { label: "Hyundai HY3800LEK-2 (70)", href: "https://www.screwfix.com/p/hyundai-hy3800lek-2-3-2kw-site-petrol-generator-230v/519xj" },
    { label: "Pramac E3250 (66)", href: "https://hertstools.co.uk/wp-content/uploads/2018/01/PRAMAC-3-KVA-Generator-E3250-HTC.pdf" },
    { label: "Multiquip GA36HRNC2 (76)", href: "https://service.multiquip.com/pdfs/GA36HRNC2_Data_Sheet.pdf" },
    { label: "Westinghouse WGen3600 (69)", href: "https://apelectric.com/content/PDF/Westpro/wgen3600_spec_sheet.pdf" },
    { label: "Honda EU2200i inverter generator (57)", href: "https://direct.powerequipment.honda.com/generators/models/eb2200i" },
  ] as Source[],
  emissions: [
    { label: "US EPA, CO2 per gallon of petrol", href: "https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle" },
    { label: "Honda EU2200i, fuel and run-time specification", href: "https://direct.powerequipment.honda.com/generators/models/eu2200i" },
  ] as Source[],
  standby: [] as Source[],
};
