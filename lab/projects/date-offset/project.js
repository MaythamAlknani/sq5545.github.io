// Date offset • sample values and transformation
const project = {
  group: 3,
  id: "date-offset",
  name: "Date offset|تقديم وتأخير التاريخ|Datum verschieben",
  desc: "Move a calendar date forward or backward by days.|أضف أياماً إلى التاريخ أو اطرحها منه.|Verschiebe ein Datum um Kalendertage vor oder zurück.",
  icon: "calendar",
  fields: [
    { label: "Start|البداية|Beginn", value: "2026-03-02", type: "date" },
    {
      label: "Days (+/−)|الأيام (+/−)|Tage (+/−)",
      value: 30,
      type: "integer",
      min: -100000,
      max: 100000,
    },
  ],
  run: ([a, b]) => iso(a + b * 86400000),
  view: "",
};
