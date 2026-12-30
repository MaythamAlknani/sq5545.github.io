// Type scale • sample values and transformation
const project = {
  group: 2,
  id: "type-scale",
  name: "Type scale|سُلّم الخطوط|Schriftskala",
  desc: "Generate a modular scale in pixels and rem for a 16 px root.|احسب سلّم أحجام الخطوط بالبكسل وrem على أساس 16 بكسل.|Berechne Schriftgrößen in Pixel und rem bei 16 px Basis.",
  icon: "type",
  fields: [
    { label: "Body (px)|حجم النص|Fließtext (px)", value: 16, type: "number", min: 1, max: 200 },
    { label: "Ratio|المعامل|Faktor", value: 1.25, type: "number", min: 1.01, max: 2 },
  ],
  run: ([a, r]) =>
    Array.from({ length: 7 }, (_, i) => {
      const x = a * r ** (i - 2);
      return fmt(x, 2) + " px  /  " + fmt(x / 16, 3) + " rem";
    }).join("\n"),
  view: "type",
};
