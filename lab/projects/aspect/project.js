// Resize dimensions • sample values and transformation
const project = {
  group: 2,
  id: "aspect",
  name: "Resize dimensions|تغيير المقاس|Bildgröße",
  desc: "Resize an image proportionally and reduce its aspect ratio.|احسب الارتفاع عند تغيير العرض مع حفظ نسبة الأبعاد.|Berechne Höhe und Seitenverhältnis bei neuer Breite.",
  icon: "frame",
  fields: [
    {
      label: "Width (px)|العرض بالبكسل|Breite (px)",
      value: 1920,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    {
      label: "Height (px)|الارتفاع بالبكسل|Höhe (px)",
      value: 1080,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    {
      label: "New width (px)|العرض الجديد|Neue Breite (px)",
      value: 1280,
      type: "integer",
      min: 1,
      max: 1000000,
    },
  ],
  run: ([a, b, c]) => {
    let x = a,
      y = b;
    while (y) [x, y] = [y, x % y];
    return a / x + " ∶ " + b / x + "\n" + c + " × " + Math.round((b * c) / a) + " px";
  },
  view: "aspect",
};
