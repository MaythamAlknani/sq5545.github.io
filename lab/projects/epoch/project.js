// Unix time • sample values and transformation
const project = {
  group: 3,
  id: "epoch",
  name: "Unix time|وقت يونكس|Unix-Zeit",
  desc: "Decode timestamps in seconds or milliseconds to UTC.|حوّل الوقت بالثواني أو المللي ثانية إلى توقيت UTC.|Konvertiere Sekunden oder Millisekunden in ein UTC-Datum.",
  icon: "clock",
  fields: [
    {
      label: "Timestamp|الطابع الزمني|Zeitstempel",
      value: 1700000000,
      type: "integer",
      min: -8640000000000000,
      max: 8640000000000000,
    },
    { label: "Unit|الوحدة|Einheit", value: "0", type: "select", options: ["s", "ms"] },
  ],
  run: ([a, m]) => new Date(a * (m ? 1 : 1000)).toISOString(),
  view: "",
};
