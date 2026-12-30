// Print dimensions • sample values and transformation
const project = {
  group: 2,
  id: "print-size",
  name: "Print dimensions|قياس الطباعة|Druckformat",
  desc: "Translate pixel dimensions to centimeters and inches.|حوّل أبعاد الصورة إلى سنتيمترات وبوصات حسب دقتها.|Rechne Pixel in Zentimeter und Zoll um.",
  icon: "print",
  fields: [
    {
      label: "Width (px)|العرض بالبكسل|Breite (px)",
      value: 3000,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    {
      label: "Height (px)|الارتفاع بالبكسل|Höhe (px)",
      value: 2400,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    { label: "PPI", value: 300, type: "integer", min: 1, max: 1000000 },
  ],
  run: ([a, b, p]) =>
    [
      ["cm", 2.54],
      ["in", 1],
    ]
      .map(([u, k]) => fmt((a * k) / p, 2) + " × " + fmt((b * k) / p, 2) + " " + u)
      .join("\n"),
  view: "",
};
