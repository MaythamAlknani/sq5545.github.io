// Environment template • sample values and transformation
const project = {
  group: 1,
  id: "env-template",
  name: "Environment template|قالب متغيرات البيئة|Umgebungsvorlage",
  desc: "Extract variable names from simple KEY=value lines. Use sample data.|استخرج الأسماء من أسطر KEY=value ببيانات تجريبية.|Extrahiere Namen aus einfachen KEY=value-Zeilen mit Testdaten.",
  icon: "sliders",
  fields: [{ label: "KEY=value", value: "PORT=3000\n# Example\nLANGUAGE=en\nPORT=8080", type: "area" }],
  run: ([s]) => {
    const keys = list(s)
      .filter((x) => !x.startsWith("#"))
      .map((r) => {
        const m = r.match(/^(?:export\s+)?([a-zA-Z_]\w*)\s*=/);
        check(m);
        return m[1] + "=";
      });
    return [...new Set(keys)].join("\n");
  },
  view: "",
};
