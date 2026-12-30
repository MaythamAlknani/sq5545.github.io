// HTML escaping • sample values and transformation
const project = {
  group: 1,
  id: "html-escape",
  name: "HTML escaping|ترميز محارف HTML|HTML maskieren",
  desc: "Convert special characters to HTML entities for code samples.|حوّل المحارف الخاصة لعرض أمثلة الكود كنص.|Maskiere Sonderzeichen für Codebeispiele.",
  icon: "brackets",
  fields: [{ label: "HTML", value: '<a href="/">Start</a>', type: "area" }],
  run: ([s]) =>
    s.replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    ),
  view: "",
};
