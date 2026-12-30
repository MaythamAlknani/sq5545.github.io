// Agenda splitter • sample values and transformation
const project = {
  group: 3,
  id: "agenda",
  name: "Agenda splitter|تقسيم الاجتماع|Zeit pro Thema",
  desc: "Split a meeting evenly by topic, assigning extra minutes first.|وزّع الدقائق بالتساوي وأعطِ الدقائق المتبقية للمواضيع الأولى.|Verteile Restminuten auf die ersten Tagesordnungspunkte.",
  icon: "list",
  fields: [
    { label: "Start|البداية|Beginn", value: "09:00", type: "time" },
    { label: "Minutes|الدقائق|Minuten", value: 45, type: "integer", min: 1, max: 1440 },
    {
      label: "Topics, one per line|موضوع في كل سطر|Ein Thema pro Zeile",
      value: "Review\nDemo\nFeedback\nNext steps",
      type: "area",
    },
  ],
  run: ([a, m, s]) => {
    const v = list(s);
    check(v.length && m >= v.length);
    return v
      .map((t, i) => {
        const from = a;
        a += Math.floor(m / v.length) + (i < m % v.length ? 1 : 0);
        return clock(from) + " – " + clock(a) + "  " + t;
      })
      .join("\n");
  },
  view: "",
};
