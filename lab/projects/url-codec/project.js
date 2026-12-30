// Query encoder • sample values and transformation
const project = {
  group: 1,
  id: "url-codec",
  name: "Query encoder|ترميز معاملات الروابط|URL-Kodierung",
  desc: "Encode or decode a single URL component.|رمّز جزءاً من رابط أو أعده إلى نص مقروء.|Kodiere oder dekodiere einen URL-Bestandteil.",
  icon: "code",
  fields: [
    { label: "Text|النص|Text", value: "a + b = 5", type: "area" },
    {
      label: "Mode|الوضع|Modus",
      value: "0",
      type: "select",
      options: ["Encode|ترميز|Kodieren", "Decode|فك الترميز|Dekodieren"],
    },
  ],
  run: ([s, m]) => (m ? decodeURIComponent(s) : encodeURIComponent(s)),
  view: "",
};
