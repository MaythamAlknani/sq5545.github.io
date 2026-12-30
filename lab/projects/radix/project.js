// Base converter • sample values and transformation
const project = {
  group: 1,
  id: "radix",
  name: "Base converter|تحويل أنظمة العد|Zahlensysteme",
  desc: "Convert whole numbers between binary, octal, decimal and hex.|حوّل الأعداد الصحيحة بين الثنائي والثماني والعشري والسداسي عشر.|Rechne ganze Zahlen in vier Zahlensysteme um.",
  icon: "digits",
  fields: [
    { label: "Number|العدد|Zahl", value: "255", type: "text" },
    {
      label: "Input base|أساس الإدخال|Eingabebasis",
      value: "0",
      type: "select",
      options: ["10", "2", "8", "16"],
    },
  ],
  run: ([v, m]) => {
    const s = latin(v.trim());
    check(s.length <= 1024 && [/^\d+$/, /^[01]+$/, /^[0-7]+$/, /^[\da-f]+$/i][m].test(s));
    const x = BigInt(["", "0b", "0o", "0x"][m] + s);
    return [2, 8, 10, 16].map((b) => b + " → " + x.toString(b).toUpperCase()).join("\n");
  },
  view: "",
};
