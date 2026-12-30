// Tint studio • sample values and transformation
const project = {
  group: 2,
  id: "palette",
  name: "Tint studio|تدرجات اللون|Farbreihe",
  desc: "Build nine swatches from light to dark with HEX codes.|ولّد تسع درجات من الفاتح للداكن مع أكوادها.|Erzeuge neun Abstufungen mit HEX-Codes.",
  icon: "palette",
  fields: [{ label: "Color|اللون|Farbe", value: "#3867DF", type: "color" }],
  run: ([s]) =>
    Array.from({ length: 9 }, (_, i) =>
      hex(rgb(s).map((x) => x + (i < 4 ? 255 - x : -x) * Math.abs(i - 4) * 0.2)),
    ).join("\n"),
  view: "palette",
};
