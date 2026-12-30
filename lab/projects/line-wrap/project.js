// Line wrapper • sample values and transformation
const project = {
  group: 0,
  id: "line-wrap",
  name: "Line wrapper|تقسيم السطور|Zeilenumbruch",
  desc: "Wrap long paragraphs at word boundaries.|قسّم الفقرات إلى أسطر مع الحفاظ على الكلمات كاملة.|Brich Absätze an Wortgrenzen um.",
  icon: "wrap",
  fields: [
    { label: "Text|النص|Text", value: "Small tools make everyday work simpler.", type: "area" },
    { label: "Target width|عرض السطر بالحروف|Zielbreite", value: 16, type: "integer", min: 1, max: 500 },
  ],
  run: ([s, k]) =>
    s
      .split("\n")
      .map((line) => {
        const out = [];
        let current = "",
          len = 0;
        for (const word of line.trim().split(/\s+/)) {
          const l = graphemes(word).length;
          if (len && len + l + 1 > k) {
            out.push(current);
            current = "";
            len = 0;
          }
          current += (len ? " " : "") + word;
          len += l + (len ? 1 : 0);
        }
        return [...out, current].join("\n");
      })
      .join("\n"),
  view: "",
};
