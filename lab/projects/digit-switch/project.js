// Digit converter • sample values and transformation
const project = {
  group: 0,
  id: "digit-switch",
  name: "Digit converter|تحويل الأرقام|Ziffern umwandeln",
  desc: "Switch between Arabic, Persian and Western digits in text.|حوّل الأرقام العربية والفارسية والغربية داخل النص.|Wechsle zwischen arabischen, persischen und westlichen Ziffern.",
  icon: "digits",
  fields: [
    { label: "Text|النص|Text", value: "طلب ABC-123 بقيمة ٢٥ د.ع", type: "area" },
    {
      label: "Output|الناتج|Ausgabe",
      value: "0",
      type: "select",
      options: ["0123456789", "٠١٢٣٤٥٦٧٨٩", "۰۱۲۳۴۵۶۷۸۹"],
    },
  ],
  run: ([s, m]) =>
    latin(s).replace(/[0-9]/g, (x) => String.fromCharCode([48, 1632, 1776][m] + Number(x))),
  view: "",
};
