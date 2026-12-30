// Carton planner • sample values and transformation
const project = {
  group: 4,
  id: "packing",
  name: "Carton planner|تعبئة الصناديق|Kartonplaner",
  desc: "Find full boxes, leftover pieces and total cartons needed.|احسب الصناديق الممتلئة والقطع المتبقية وإجمالي الصناديق.|Berechne volle Kartons, Reststücke und Gesamtbedarf.",
  icon: "layers",
  fields: [
    { label: "Quantity|الكمية|Menge", value: 142, type: "integer", min: 1, max: 1000000 },
    {
      label: "Pieces per carton|قطع في الصندوق|Stück je Karton",
      value: 12,
      type: "integer",
      min: 1,
      max: 1000000,
    },
  ],
  run: ([a, b]) =>
    rows(
      ["Total boxes|مجموع الصناديق|Kartons gesamt", Math.ceil(a / b)],
      ["Full boxes|صناديق ممتلئة|Volle Kartons", Math.floor(a / b)],
      ["Loose pieces|قطع متبقية|Reststücke", a % b],
    ),
  view: "",
};
