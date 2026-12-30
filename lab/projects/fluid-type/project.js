// Fluid typography • sample values and transformation
const project = {
  group: 2,
  id: "fluid-type",
  name: "Fluid typography|خط متجاوب|Flexible Schrift",
  desc: "Create a CSS clamp between two screen widths.|احسب صيغة CSS لتكبير الخط تدريجياً بين شاشتين.|Erstelle eine CSS-clamp-Funktion für zwei Bildschirmbreiten.",
  icon: "resize",
  fields: [
    {
      label: "Small screen (px)|عرض الشاشة الصغيرة|Kleiner Bildschirm",
      value: 360,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    {
      label: "Large screen (px)|عرض الشاشة الكبيرة|Großer Bildschirm",
      value: 1360,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    {
      label: "Min font (px)|أصغر خط|Kleinste Schrift",
      value: 16,
      type: "number",
      min: 1,
      max: 1000000000000,
    },
    {
      label: "Max font (px)|أكبر خط|Größte Schrift",
      value: 36,
      type: "number",
      min: 1,
      max: 1000000000000,
    },
  ],
  run: ([a, b, c, d]) => {
    check(b > a && d > c);
    const m = (d - c) / (b - a);
    return (
      "font-size: clamp(" +
      c +
      "px, " +
      Number((c - a * m).toFixed(5)) +
      "px + " +
      Number((100 * m).toFixed(5)) +
      "vw, " +
      d +
      "px);"
    );
  },
  view: "",
};
