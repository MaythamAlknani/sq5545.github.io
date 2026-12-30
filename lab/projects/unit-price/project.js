// Pack comparison • sample values and transformation
const project = {
  group: 4,
  id: "unit-price",
  name: "Pack comparison|مقارنة العبوات|Grundpreisvergleich",
  desc: "Compare two packs by price per unit using the same measure.|قارن عبوتين حسب سعر الوحدة بنفس وحدة القياس.|Vergleiche zwei Packungen pro Einheit im selben Maß.",
  icon: "scale",
  fields: [
    { label: "Price A|سعر أ|Preis A", value: 8, type: "number", min: 0, max: 1000000000000 },
    { label: "Quantity A|كمية أ|Menge A", value: 4, type: "number", min: 0.000001, max: 1000000000000 },
    { label: "Price B|سعر ب|Preis B", value: 9, type: "number", min: 0, max: 1000000000000 },
    { label: "Quantity B|كمية ب|Menge B", value: 6, type: "number", min: 0.000001, max: 1000000000000 },
  ],
  run: ([a, b, c, d]) => {
    const x = a / b,
      y = c / d;
    return rows(
      ["A", x],
      ["B", y],
      ["Lower price|الأرخص|Günstiger", x === y ? "A = B" : x < y ? "A" : "B"],
    );
  },
  view: "",
};
