// Date distance • sample values and transformation
const project = {
  group: 3,
  id: "date-span",
  name: "Date distance|الفرق بين تاريخين|Datumsabstand",
  desc: "Count elapsed days and full weeks between two dates.|احسب الأيام والأسابيع الكاملة بين تاريخين.|Zähle vergangene Tage und volle Wochen.",
  icon: "calendar",
  fields: [
    { label: "Start|البداية|Beginn", value: "2026-03-02", type: "date" },
    { label: "End|النهاية|Ende", value: "2026-03-09", type: "date" },
  ],
  run: ([a, b]) => {
    const days = Math.abs(b - a) / 86400000;
    return rows(
      ["Days|أيام|Tage", days],
      ["Full weeks|أسابيع كاملة|Ganze Wochen", Math.floor(days / 7)],
      ["Remaining days|أيام متبقية|Resttage", days % 7],
    );
  },
  view: "",
};
