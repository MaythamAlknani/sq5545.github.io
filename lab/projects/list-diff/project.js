// List comparison • sample values and transformation
const project = {
  group: 0,
  id: "list-diff",
  name: "List comparison|مقارنة قائمتين|Listenvergleich",
  desc: "Find missing and shared items across two lists.|اعثر على العناصر المشتركة والناقصة بين قائمتين.|Finde gemeinsame und fehlende Einträge.",
  icon: "diff",
  fields: [
    { label: "List A|القائمة أ|Liste A", value: "A10\nA20\nA30", type: "area" },
    { label: "List B|القائمة ب|Liste B", value: "A30\nA20\nB40", type: "area" },
  ],
  run: ([s, t]) => {
    const a = new Set(list(s)),
      b = new Set(list(t)),
      pick = (x, y, k) => [...x].filter((v) => y.has(v) === k).join("\n") || "—";
    return (
      tr("Only A|فقط في أ|Nur A") +
      "\n" +
      pick(a, b, false) +
      "\n\n" +
      tr("Both|مشترك|Gemeinsam") +
      "\n" +
      pick(a, b, true) +
      "\n\n" +
      tr("Only B|فقط في ب|Nur B") +
      "\n" +
      pick(b, a, false)
    );
  },
  view: "",
};
