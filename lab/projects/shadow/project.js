// Shadow workshop • sample values and transformation
const project = {
  group: 2,
  id: "shadow",
  name: "Shadow workshop|تصميم الظلال|Schattenwerkstatt",
  desc: "Tune offset, blur and opacity for a CSS box shadow.|اضبط الإزاحة والضبابية والشفافية لظل العنصر.|Passe Versatz, Unschärfe und Deckkraft an.",
  icon: "stack",
  fields: [
    { label: "Horizontal (px)|أفقي|Horizontal", value: 0, type: "number", min: -60, max: 60 },
    { label: "Vertical (px)|عمودي|Vertikal", value: 12, type: "number", min: -60, max: 60 },
    { label: "Blur (px)|الضبابية|Unschärfe", value: 24, type: "number", min: 0, max: 100 },
    { label: "Opacity (%)|العتامة ٪|Deckkraft (%)", value: 22, type: "number", min: 0, max: 100 },
  ],
  run: ([x, y, b, a]) =>
    "box-shadow: " + x + "px " + y + "px " + b + "px rgba(20, 25, 55, " + a / 100 + ");",
  view: "shadow",
};
