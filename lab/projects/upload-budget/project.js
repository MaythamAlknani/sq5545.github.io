// Video bitrate budget • sample values and transformation
const project = {
  group: 5,
  id: "upload-budget",
  name: "Video bitrate budget|حد بت الفيديو|Bitratenbudget",
  desc: "Fit video to a file limit after reserving 3% for overhead.|احسب معدل بت الفيديو ضمن حجم محدد مع حجز ٣٪ لبيانات الملف.|Plane die Videobitrate mit 3 % Reserve für Zusatzdaten.",
  icon: "sliders",
  fields: [
    {
      label: "File limit (MB)|حد الحجم (MB)|Dateilimit (MB)",
      value: 100,
      type: "number",
      min: 0.000001,
      max: 1000000000000,
    },
    { label: "Minutes|الدقائق|Minuten", value: 2, type: "number", min: 0.000001, max: 1000000000000 },
    {
      label: "Audio (kbps)|الصوت (kbps)|Audio (kbit/s)",
      value: 128,
      type: "number",
      min: 0,
      max: 1000000000000,
    },
  ],
  run: ([s, m, a]) => {
    const b = Math.floor((s * 8000 * 0.97) / (m * 60) - a);
    check(b > 0);
    return b + " kbps";
  },
  view: "",
};
