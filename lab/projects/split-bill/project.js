// Bill sharing • sample values and transformation
const project = {
  group: 4,
  id: "split-bill",
  name: "Bill sharing|تقسيم الفاتورة|Rechnung teilen",
  desc: "Split a bill to the cent, distributing the remainder fairly.|وزّع الفاتورة دون ضياع الكسور حتى آخر جزء من المئة.|Teile einen Betrag centgenau und verteile den Rest.",
  icon: "users",
  fields: [
    { label: "Amount|المبلغ|Betrag", value: 100, type: "number", min: 0, max: 1000000000000 },
    { label: "People|الأشخاص|Personen", value: 3, type: "integer", min: 1, max: 10000 },
  ],
  run: ([a, b]) => {
    const cents = Math.round((a + Number.EPSILON) * 100),
      low = Math.floor(cents / b),
      rest = cents % b;
    return [
      rest ? fmt(rest) + " × " + fmt((low + 1) / 100, 2) : "",
      fmt(b - rest) + " × " + fmt(low / 100, 2),
    ]
      .filter(Boolean)
      .join("\n");
  },
  view: "",
};
