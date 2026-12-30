// Recurring dates • sample values and transformation
const project = {
  group: 3,
  id: "recurring",
  name: "Recurring dates|تكرار المواعيد|Terminserie",
  desc: "List future appointments by interval with weekday names.|ولّد سلسلة مواعيد بفاصل ثابت مع أسماء الأيام.|Erzeuge Folgetermine mit Wochentagen in festen Abständen.",
  icon: "repeat",
  fields: [
    { label: "Start|البداية|Beginn", value: "2026-03-02", type: "date" },
    {
      label: "Interval (days)|الفاصل بالأيام|Abstand (Tage)",
      value: 14,
      type: "integer",
      min: 1,
      max: 3650,
    },
    { label: "Occurrences|عدد المواعيد|Termine", value: 6, type: "integer", min: 1, max: 120 },
  ],
  run: ([d, g, k]) =>
    Array.from({ length: k }, (_, i) => {
      const day = d + i * g * 86400000;
      return (
        iso(day) +
        "   " +
        new Intl.DateTimeFormat(lang, { weekday: "long", timeZone: "UTC" }).format(day)
      );
    }).join("\n"),
  view: "",
};
