// Audio storage • sample values and transformation
const project = {
  group: 5,
  id: "pcm-size",
  name: "Audio storage|مساحة الصوت الخام|Audiospeicher",
  desc: "Estimate uncompressed PCM size before container headers.|قدّر حجم بيانات PCM غير المضغوطة دون الترويسات.|Schätze die PCM-Datenmenge ohne Dateikopf.",
  icon: "headphones",
  fields: [
    { label: "Minutes|الدقائق|Minuten", value: 3, type: "number", min: 0.000001, max: 1000000000000 },
    { label: "Hz", value: 48000, type: "integer", min: 1, max: 1000000 },
    { label: "Bits|عدد البتات|Bits", value: 24, type: "integer", min: 1, max: 64 },
    { label: "Channels|القنوات|Kanäle", value: 2, type: "integer", min: 1, max: 64 },
  ],
  run: ([m, r, b, c]) => fmt((m * 60 * r * b * c) / 8e6) + " MB",
  view: "",
};
