// Focus sessions • sample values and transformation
const project = {
  group: 3,
  id: "focus-blocks",
  name: "Focus sessions|جلسات التركيز|Fokusplan",
  desc: "Create a timetable of focus blocks and short pauses.|أنشئ جدول تركيز مع استراحات قصيرة بين الجلسات.|Plane Arbeitsblöcke mit kurzen Pausen.",
  icon: "timer",
  fields: [
    { label: "Start|البداية|Beginn", value: "09:00", type: "time" },
    { label: "Sessions|عدد الجلسات|Blöcke", value: 4, type: "integer", min: 1, max: 24 },
    { label: "Focus (min)|التركيز بالدقائق|Fokus (min)", value: 25, type: "integer", min: 1, max: 180 },
    { label: "Pause (min)|الراحة بالدقائق|Pause (min)", value: 5, type: "integer", min: 0, max: 90 },
  ],
  run: ([a, k, d, b]) =>
    Array.from({ length: k }, (_, i) => {
      const s = a + i * (d + b);
      return clock(s) + " – " + clock(s + d);
    }).join("\n"),
  view: "",
};
