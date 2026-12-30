// CSV to JSON • sample values and transformation
const project = {
  group: 1,
  id: "csv-records",
  name: "CSV to JSON|تحويل CSV إلى JSON|CSV zu JSON",
  desc: "Map rows to objects using their header names.|حوّل صفوف الجدول إلى كائنات بمفاتيح من أسماء الأعمدة.|Wandle Tabellenzeilen anhand der Spaltennamen in Objekte um.",
  icon: "table",
  fields: [
    { label: "CSV", value: 'item,qty\n"USB, C",3\nHDMI,9', type: "area" },
    { label: "Separator|الفاصل|Trennzeichen", value: "0", type: "select", options: [",", ";", "Tab"] },
  ],
  run: ([s, m]) => {
    const d = [",", ";", "\t"][m],
      data = [];
    let row = [],
      v = "",
      quoted = false,
      closed = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (quoted) {
        if (c !== '"') v += c;
        else if (s[i + 1] === '"') {
          v += '"';
          i++;
        } else {
          quoted = false;
          closed = true;
        }
      } else if (c === d || c === "\n") {
        row.push(v);
        v = "";
        closed = false;
        if (c === "\n") {
          data.push(row);
          row = [];
        }
      } else if (c === '"' && !v && !closed) quoted = true;
      else {
        check(!closed && c !== '"');
        v += c;
      }
    }
    check(!quoted);
    if (v || row.length || closed) data.push([...row, v]);
    const [keys, ...rest] = data;
    check(
      keys?.length &&
        rest.length &&
        keys.every((x) => x.trim()) &&
        new Set(keys).size === keys.length &&
        rest.every((r) => r.length === keys.length),
    );
    return JSON.stringify(
      rest.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]]))),
      null,
      2,
    );
  },
  view: "",
};
