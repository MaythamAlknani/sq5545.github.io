// Tracking cleanup • sample values and transformation
const project = {
  group: 1,
  id: "clean-link",
  name: "Tracking cleanup|تنظيف الروابط|Tracking entfernen",
  desc: "Remove common campaign parameters while keeping other fields.|احذف معاملات الحملات الشائعة واحتفظ ببقية الرابط.|Entferne gängige Kampagnenparameter aus Links.",
  icon: "filter",
  fields: [
    { label: "URL", value: "https://example.org/shop?id=42&utm_medium=email&fbclid=abc", type: "text" },
  ],
  run: ([s]) => {
    const u = new URL(s);
    check(/^https?:$/.test(u.protocol));
    for (const k of [...u.searchParams.keys()])
      if (/^(utm_.*|fbclid|gclid|msclkid|mc_eid|mc_cid)$/i.test(k)) u.searchParams.delete(k);
    return u.href;
  },
  view: "",
};
