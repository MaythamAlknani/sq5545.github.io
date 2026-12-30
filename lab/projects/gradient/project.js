// Gradient lab • sample values and transformation
const project = {
  group: 2,
  id: "gradient",
  name: "Gradient lab|صانع التدرج|Farbverlauf",
  desc: "Compose a two-color CSS gradient with live preview.|صمّم تدرجاً لونياً وجرّب اتجاهه وانسخ كود CSS.|Erstelle einen zweifarbigen CSS-Verlauf mit Vorschau.",
  icon: "sun",
  fields: [
    { label: "Color|اللون|Farbe", value: "#6244DB", type: "color" },
    { label: "Second color|اللون الثاني|Zweite Farbe", value: "#37e5b3", type: "color" },
    { label: "Angle (°)|الزاوية بالدرجات|Winkel (°)", value: 120, type: "number", min: 0, max: 360 },
  ],
  run: ([a, b, d]) => "background: linear-gradient(" + d + "deg, " + a + ", " + b + ");",
  view: "gradient",
};
