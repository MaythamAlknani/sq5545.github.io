// Percentage change • sample values and transformation
const project = {
  group: 4,
  id: "change",
  name: "Percentage change|نسبة التغيّر|Prozentänderung",
  desc: "Measure the difference and rate of change from a baseline.|احسب مقدار التغيّر ونسبته من القيمة الأصلية.|Berechne die absolute und relative Änderung zum Ausgangswert.",
  icon: "trend",
  fields: [
    { label: "Before|قبل|Vorher", value: 80, type: "number", min: 0.000001, max: 1000000000000 },
    { label: "After|بعد|Nachher", value: 100, type: "number", min: 0, max: 1000000000000 },
  ],
  run: ([a, b]) =>
    rows(
      ["Difference|الفرق|Differenz", b - a],
      ["Change|التغيّر|Änderung", fmt(((b - a) * 100) / a) + "%"],
    ),
  view: "",
};
