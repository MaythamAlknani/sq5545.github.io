// Tile estimator • sample values and transformation
const project = {
  group: 4,
  id: "tile-count",
  name: "Tile estimator|تقدير البلاط|Fliesenbedarf",
  desc: "Estimate tile count by area with a waste allowance.|قدّر عدد البلاطات حسب المساحة ونسبة الهدر.|Schätze die Fliesenanzahl nach Fläche inklusive Verschnitt.",
  icon: "grid",
  fields: [
    {
      label: "Area (m²)|المساحة بالمتر المربع|Fläche (m²)",
      value: 18,
      type: "number",
      min: 0.000001,
      max: 1000000000000,
    },
    {
      label: "Length (cm)|الطول بالسم|Länge (cm)",
      value: 60,
      type: "number",
      min: 0.000001,
      max: 1000000000000,
    },
    {
      label: "Width (cm)|العرض بالسم|Breite (cm)",
      value: 30,
      type: "number",
      min: 0.000001,
      max: 1000000000000,
    },
    { label: "Waste (%)|الهدر ٪|Verschnitt (%)", value: 10, type: "number", min: 0, max: 100 },
  ],
  run: ([s, a, b, k]) => rows(["Tiles|بلاطات|Fliesen", Math.ceil((s * 100 * (100 + k)) / (a * b))]),
  view: "",
};
