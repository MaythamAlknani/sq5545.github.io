// Batch replace • sample values and transformation
const project = {
  group: 0,
  id: "phrase-swap",
  name: "Batch replace|استبدال العبارات|Textersatz",
  desc: "Replace a literal phrase everywhere or delete it.|بدّل عبارة في كل النص أو احذفها.|Ersetze oder lösche eine Zeichenfolge im gesamten Text.",
  icon: "swap",
  fields: [
    { label: "Text|النص|Text", value: "Hello Earth. Welcome to Earth.", type: "area" },
    { label: "Find|ابحث عن|Suchen", value: "Earth", type: "text" },
    {
      label: "Replace with (optional)|البديل (اختياري)|Ersatz (optional)",
      value: "Mars",
      type: "optional",
    },
  ],
  run: ([s, a, b]) => {
    const parts = s.split(a);
    check(s.length + (parts.length - 1) * (b.length - a.length) < 3000000);
    return parts.join(b);
  },
  view: "",
};
