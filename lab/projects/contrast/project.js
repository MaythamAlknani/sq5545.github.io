// Contrast preview • sample values and transformation
const project = {
  group: 2,
  id: "contrast",
  name: "Contrast preview|تباين الألوان|Kontrastvorschau",
  desc: "Preview text on a background and measure its luminance ratio.|عاين الكتابة على الخلفية وقِس نسبة التباين.|Prüfe Text auf einer Fläche und miss den Kontrast.",
  icon: "contrast",
  fields: [
    { label: "Text|النص|Text", value: "#111111", type: "color" },
    { label: "Background|الخلفية|Hintergrund", value: "#ffffff", type: "color" },
  ],
  run: ([a, b]) => {
    const l = (s) =>
      rgb(s)
        .map((x) => x / 255)
        .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
        .reduce((sum, x, i) => sum + x * [0.2126, 0.7152, 0.0722][i], 0.05);
    return fmt(Math.max(l(a), l(b)) / Math.min(l(a), l(b)), 2) + " ∶ 1";
  },
  view: "contrast",
};
