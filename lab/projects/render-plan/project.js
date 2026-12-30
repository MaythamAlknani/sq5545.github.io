// Render forecast • sample values and transformation
const project = {
  group: 5,
  id: "render-plan",
  name: "Render forecast|تقدير وقت الرندر|Renderprognose",
  desc: "Estimate completion time for equally fast parallel workers.|قدّر مدة الرندر بتوزيع الإطارات على أجهزة متساوية السرعة.|Plane die Renderdauer mit gleich schnellen Rechnern.",
  icon: "stack",
  fields: [
    { label: "Frames|الإطارات|Frames", value: 1500, type: "integer", min: 1, max: 1000000000 },
    {
      label: "Seconds per frame|ثوانٍ لكل إطار|Sekunden je Bild",
      value: 12,
      type: "number",
      min: 0.001,
      max: 86400,
    },
    { label: "Workers|أجهزة|Rechner", value: 3, type: "integer", min: 1, max: 1000000 },
  ],
  run: ([a, b, c]) => duration((Math.ceil(a / c) * b) / 60),
  view: "",
};
