// Natural sorting • sample values and transformation
const project = {
  group: 0,
  id: "sort-lines",
  name: "Natural sorting|الفرز الطبيعي|Natürliche Sortierung",
  desc: "Sort filenames and labels by number and language.|رتّب أسماء الملفات حسب اللغة وتسلسل الأرقام.|Sortiere Dateinamen nach Sprache und Zahlenwert.",
  icon: "sort",
  fields: [
    {
      label: "One item per line|عنصر في كل سطر|Ein Eintrag pro Zeile",
      value: "File 12\nFile 3\nFile 1",
      type: "area",
    },
    {
      label: "Mode|الوضع|Modus",
      value: "0",
      type: "select",
      options: ["Ascending|تصاعدي|Aufsteigend", "Descending|تنازلي|Absteigend"],
    },
  ],
  run: ([s, m]) => {
    const c = new Intl.Collator(lang, { numeric: true, sensitivity: "base" });
    return list(s)
      .sort((a, b) => c.compare(a, b) * (m ? -1 : 1))
      .join("\n");
  },
  view: "",
};
