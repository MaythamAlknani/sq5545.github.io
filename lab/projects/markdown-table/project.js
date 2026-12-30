// Markdown table • sample values and transformation
const project = {
  group: 1,
  id: "markdown-table",
  name: "Markdown table|جدول Markdown|Markdown-Tabelle",
  desc: "Turn a tab-separated spreadsheet selection into a GitHub table.|حوّل خلايا منسوخة من جدول بيانات إلى جدول GitHub.|Formatiere kopierte Tabellenzellen für GitHub.",
  icon: "table",
  fields: [
    {
      label: "Tab-separated rows|صفوف مفصولة بعلامة جدولة|Zeilen mit Tabulatoren",
      value: "Item\tQty\nCable\t2\nScreen\t1",
      type: "area",
    },
  ],
  run: ([s]) => {
    const r = s
      .trimEnd()
      .split("\n")
      .map((x) => x.split("\t").map((t) => t.replaceAll("\\", "\\\\").replaceAll("|", "\\|")));
    check(r[0].length > 1 && r.every((x) => x.length === r[0].length));
    r.splice(
      1,
      0,
      r[0].map(() => "---"),
    );
    return r.map((x) => "| " + x.join(" | ") + " |").join("\n");
  },
  view: "",
};
