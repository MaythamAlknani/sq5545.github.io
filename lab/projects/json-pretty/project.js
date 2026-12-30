// JSON formatter • sample values and transformation
const project = {
  group: 1,
  id: "json-pretty",
  name: "JSON formatter|تنسيق JSON|JSON formatieren",
  desc: "Validate, indent or compact JSON data.|تحقّق من صحة البيانات ونسّقها أو اضغطها.|Prüfe JSON und formatiere es kompakt oder eingerückt.",
  icon: "code",
  fields: [
    { label: "JSON", value: '{"locale":"ar","items":[1,2,3]}', type: "area" },
    {
      label: "Mode|الوضع|Modus",
      value: "0",
      type: "select",
      options: ["Indent|مسافات بادئة|Einrücken", "Compact|مضغوط|Kompakt"],
    },
  ],
  run: ([s, m]) => JSON.stringify(JSON.parse(s), null, m ? 0 : 2),
  view: "",
};
