// Keyword ranking • sample values and transformation
const project = {
  group: 0,
  id: "word-rank",
  name: "Keyword ranking|تكرار الكلمات|Worthäufigkeit",
  desc: "Rank words by frequency in a passage.|رتّب الكلمات حسب تكرارها في النص.|Sortiere Wörter nach ihrer Häufigkeit.",
  icon: "bars",
  fields: [
    {
      label: "Text|النص|Text",
      value: "Design for people. Code for people. People first.",
      type: "area",
    },
    { label: "Top results|عدد النتائج|Ergebnisse", value: 5, type: "integer", min: 1, max: 100 },
  ],
  run: ([s, k]) => {
    const freq = new Map();
    for (const w of words(s.toLowerCase())) freq.set(w, (freq.get(w) || 0) + 1);
    return [...freq]
      .sort((a, b) => b[1] - a[1])
      .slice(0, k)
      .map(([w, c]) => w + " × " + fmt(c))
      .join("\n");
  },
  view: "",
};
