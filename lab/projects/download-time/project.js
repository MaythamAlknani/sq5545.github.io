// Transfer time • sample values and transformation
const project = {
  group: 5,
  id: "download-time",
  name: "Transfer time|وقت التحميل|Übertragungsdauer",
  desc: "Estimate download duration from file size and effective speed.|قدّر مدة التنزيل من حجم الملف وسرعة الاتصال الفعلية.|Schätze die Dauer anhand der effektiven Datenrate.",
  icon: "download",
  fields: [
    { label: "MB", value: 750, type: "number", min: 0.000001, max: 1000000000000 },
    {
      label: "Mbps|ميغابت بالثانية|Mbit/s",
      value: 50,
      type: "number",
      min: 0.000001,
      max: 1000000000000,
    },
  ],
  run: ([s, v]) => duration((8 * s) / v / 60),
  view: "",
};
