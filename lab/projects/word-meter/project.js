// Writing stats • sample values and transformation
const project = {
  group: 0,
  id: "word-meter",
  name: "Writing stats|إحصائيات النص|Textstatistik",
  desc: "Count words, characters and estimated reading time.|احسب الكلمات والحروف ووقت القراءة التقريبي.|Zähle Wörter, Zeichen und geschätzte Lesedauer.",
  icon: "text",
  fields: [
    { label: "Text|النص|Text", value: "Hello Berlin!\nمرحباً يا بغداد", type: "area" },
    {
      label: "Words per minute|كلمة بالدقيقة|Wörter pro Minute",
      value: 200,
      type: "integer",
      min: 1,
      max: 1000000,
    },
  ],
  run: ([s, r]) => {
    const w = words(s).length;
    return rows(
      ["Words|الكلمات|Wörter", w],
      ["Characters|الحروف|Zeichen", graphemes(s).length],
      ["Lines|الأسطر|Zeilen", s.split("\n").length],
      ["Reading time (s)|زمن القراءة بالثواني|Lesezeit (s)", Math.ceil((60 * w) / r)],
    );
  },
  view: "",
};
