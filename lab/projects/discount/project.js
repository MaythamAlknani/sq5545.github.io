// Sale price • sample values and transformation
const project = {
  group: 4,
  id: "discount",
  name: "Sale price|سعر التخفيض|Angebotspreis",
  desc: "Calculate savings and final price after two successive discounts.|احسب التوفير والسعر النهائي بعد خصمين متتاليين.|Berechne Ersparnis und Endpreis bei zwei Rabatten.",
  icon: "tag",
  fields: [
    { label: "Price|السعر|Preis", value: 120, type: "number", min: 0, max: 1000000000000 },
    { label: "First (%)|الخصم الأول ٪|Erster Rabatt (%)", value: 25, type: "number", min: 0, max: 100 },
    { label: "Extra (%)|خصم إضافي ٪|Zusatzrabatt (%)", value: 10, type: "number", min: 0, max: 100 },
  ],
  run: ([a, b, c]) => {
    const p = a * (1 - b / 100) * (1 - c / 100);
    return rows(
      ["Final price|السعر النهائي|Endpreis", fmt(p, 2)],
      ["Saved|التوفير|Gespart", fmt(a - p, 2)],
    );
  },
  view: "",
};
