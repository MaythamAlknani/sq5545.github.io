// Loop length • sample values and transformation
const project = {
  group: 5,
  id: "loop-time",
  name: "Loop length|طول الحلقة الصوتية|Loop-Länge",
  desc: "Calculate loop duration and sample count from beats and bars.|احسب زمن الحلقة وعدد العينات من الإيقاع والموازير.|Ermittle Dauer und Samplezahl aus Takt und Tempo.",
  icon: "repeat",
  fields: [
    { label: "BPM", value: 120, type: "number", min: 1, max: 1000 },
    { label: "Bars|الموازير|Takte", value: 8, type: "integer", min: 1, max: 1000000 },
    {
      label: "Beats per bar|ضربات لكل مازورة|Schläge je Takt",
      value: 4,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    { label: "Hz", value: 48000, type: "integer", min: 1, max: 1000000 },
  ],
  run: ([b, n, k, r]) => {
    const sec = (60 * n * k) / b;
    return fmt(sec) + " s\n" + rows(["Samples|عينات|Samples", Math.round(r * sec)]);
  },
  view: "",
};
