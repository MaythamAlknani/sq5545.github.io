// Stock alert • sample values and transformation
const project = {
  group: 4,
  id: "reorder",
  name: "Stock alert|نقطة إعادة الطلب|Meldebestand",
  desc: "Estimate when to reorder from demand, lead time and buffer.|احسب متى تحتاج لإعادة الطلب حسب الاستهلاك ووقت التوريد والاحتياطي.|Plane den Nachbestellpunkt mit Verbrauch, Lieferzeit und Puffer.",
  icon: "box",
  fields: [
    { label: "In stock|المخزون|Vorrat", value: 120, type: "number", min: 0, max: 1000000000000 },
    {
      label: "Daily use|الاستهلاك اليومي|Tagesverbrauch",
      value: 8,
      type: "number",
      min: 0.000001,
      max: 1000000000000,
    },
    {
      label: "Lead time (days)|مدة التوريد بالأيام|Lieferzeit (Tage)",
      value: 7,
      type: "number",
      min: 0,
      max: 1000000000000,
    },
    {
      label: "Buffer units|وحدات الاحتياط|Reserve",
      value: 16,
      type: "number",
      min: 0,
      max: 1000000000000,
    },
  ],
  run: ([a, b, c, d]) => {
    const limit = Math.ceil(b * c + d);
    return rows(
      ["Reorder at|اطلب عند|Meldebestand", limit],
      [
        "Full days until reorder|أيام كاملة حتى الطلب|Volle Tage bis Bestellung",
        Math.max(0, Math.floor((a - limit) / b)),
      ],
    );
  },
  view: "",
};
