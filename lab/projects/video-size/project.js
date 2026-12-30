// Video size • sample values and transformation
const project = {
  group: 5,
  id: "video-size",
  name: "Video size|حجم الفيديو|Videogröße",
  desc: "Estimate file size from average video and audio bitrates.|قدّر حجم الفيديو من متوسط معدلي بت الصورة والصوت.|Schätze die Dateigröße mit mittlerer Video- und Audiobitrate.",
  icon: "film",
  fields: [
    { label: "Minutes|الدقائق|Minuten", value: 3, type: "number", min: 0.000001, max: 1000000000000 },
    {
      label: "Video (Mbps)|الفيديو (Mbps)|Video (Mbit/s)",
      value: 8,
      type: "number",
      min: 0,
      max: 1000000000000,
    },
    {
      label: "Audio (kbps)|الصوت (kbps)|Ton (kbit/s)",
      value: 128,
      type: "number",
      min: 0,
      max: 1000000000000,
    },
  ],
  run: ([m, v, a]) => fmt((m * 60 * (v + a / 1000)) / 8, 2) + " MB",
  view: "",
};
