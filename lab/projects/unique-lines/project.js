// List cleaner • sample values and transformation
const project = {
  group: 0,
  id: "unique-lines",
  name: "List cleaner|تنظيف القوائم|Listen bereinigen",
  desc: "Remove repeats and blank lines while keeping the original order.|احذف التكرار والأسطر الفارغة مع حفظ الترتيب.|Entferne Leerzeilen und Duplikate in Originalreihenfolge.",
  icon: "list",
  fields: [
    {
      label: "One item per line|عنصر في كل سطر|Ein Eintrag pro Zeile",
      value: "Berlin\nبغداد\nBerlin\nTokyo\nبغداد",
      type: "area",
    },
  ],
  run: ([s]) => [...new Set(list(s))].join("\n"),
  view: "",
};
