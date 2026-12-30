// Color translator • sample values and transformation
const project = {
  group: 2,
  id: "color-code",
  name: "Color translator|تحويل الألوان|Farbwerte",
  desc: "Read HEX, RGB and HSL values from one color.|استخرج قيم HEX وRGB وHSL لأي لون.|Lies HEX, RGB und HSL einer Farbe ab.",
  icon: "drop",
  fields: [{ label: "Color|اللون|Farbe", value: "#6244DB", type: "color" }],
  run: ([s]) => {
    const [r, g, b] = rgb(s).map((x) => x / 255),
      hi = Math.max(r, g, b),
      lo = Math.min(r, g, b),
      d = hi - lo,
      l = (hi + lo) / 2;
    const h = d === 0 ? 0 : 60 * (hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4);
    return [
      s.toUpperCase(),
      "rgb(" + rgb(s).join(", ") + ")",
      "hsl(" +
        (Math.round(h + 360) % 360) +
        ", " +
        (d ? Math.round((100 * d) / (1 - Math.abs(2 * l - 1))) : 0) +
        "%, " +
        Math.round(l * 100) +
        "%)",
    ].join("\n");
  },
  view: "swatch",
};
