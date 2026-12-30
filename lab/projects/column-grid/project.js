// Grid planner • sample values and transformation
const project = {
  group: 2,
  id: "column-grid",
  name: "Grid planner|شبكة الأعمدة|Spaltenraster",
  desc: "Fit equal columns between margins and gaps.|وزّع أعمدة متساوية بعد خصم الهوامش والفواصل.|Verteile gleiche Spalten zwischen Rändern und Abständen.",
  icon: "grid",
  fields: [
    {
      label: "Width (px)|العرض بالبكسل|Breite (px)",
      value: 1200,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    { label: "Columns|الأعمدة|Spalten", value: 12, type: "integer", min: 1, max: 32 },
    { label: "Gap (px)|الفاصل|Abstand (px)", value: 16, type: "number", min: 0, max: 1000000000000 },
    {
      label: "Margin per side (px)|الهامش لكل جهة|Rand je Seite (px)",
      value: 32,
      type: "number",
      min: 0,
      max: 1000000000000,
    },
  ],
  run: ([a, b, c, d]) => {
    const width = (a - 2 * d - (b - 1) * c) / b;
    check(width > 0);
    return fmt(width, 3) + " px × " + b;
  },
  view: "grid",
};
