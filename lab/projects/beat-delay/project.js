// Beat delay • sample values and transformation
const project = {
  group: 5,
  id: "beat-delay",
  name: "Beat delay|زمن الإيقاع|Delay-Zeiten",
  desc: "Get straight, dotted and triplet delay times for a tempo.|حوّل سرعة الإيقاع إلى أزمنة التأخير بالمللي ثانية.|Berechne gerade, punktierte und triolische Delay-Werte.",
  icon: "wave",
  fields: [
    { label: "BPM", value: 120, type: "number", min: 1, max: 1000 },
    {
      label: "Mode|الوضع|Modus",
      value: "0",
      type: "select",
      options: ["Straight|عادي|Gerade", "Dotted|منقوط|Punktiert", "Triplet|ثلاثي|Triolisch"],
    },
  ],
  run: ([b, m]) =>
    [1, 2, 4, 8, 16, 32]
      .map((d) => "1/" + d + "   " + fmt((240000 * [1, 1.5, 2 / 3][m]) / (b * d), 3) + " ms")
      .join("\n"),
  view: "",
};
