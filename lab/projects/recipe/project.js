// Recipe scaler • sample values and transformation
const project = {
  group: 4,
  id: "recipe",
  name: "Recipe scaler|تعديل الوصفة|Mengen anpassen",
  desc: "Scale a list of ingredient amounts to a new serving count.|غيّر كميات المكونات حسب عدد الحصص الجديد.|Passe Zutatenmengen an eine neue Portionszahl an.",
  icon: "scale",
  fields: [
    {
      label: "Original servings|الحصص الأصلية|Portionen vorher",
      value: 4,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    {
      label: "New servings|الحصص الجديدة|Portionen neu",
      value: 6,
      type: "integer",
      min: 1,
      max: 1000000,
    },
    {
      label: "Amount then ingredient per line|الكمية ثم المكون لكل سطر|Je Zeile Menge und Zutat",
      value: "200 g flour\n2 eggs\n100 ml milk",
      type: "area",
    },
  ],
  run: ([a, b, s]) =>
    list(s)
      .map((x) => {
        const match = latin(x).match(/^(\d+(?:[.,٫]\d+)?)\s+(.+)$/u);
        check(match);
        return fmt((number(match[1]) * b) / a, 3) + " " + match[2];
      })
      .join("\n"),
  view: "",
};
