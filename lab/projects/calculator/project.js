// Pocket calculator • sample values and transformation
const project = {
  group: 4,
  id: "calculator",
  name: "Pocket calculator|الحاسبة السريعة|Taschenrechner",
  desc: "Calculate with two numbers and keep the result for copying.|اختر العملية بين عددين وانسخ النتيجة.|Rechne mit zwei Zahlen und kopiere das Ergebnis.",
  icon: "calc",
  fields: [
    { label: "A", value: 144, type: "number", min: -1000000000000, max: 1000000000000 },
    {
      label: "Operation|العملية|Rechenart",
      value: "0",
      type: "select",
      options: ["+", "−", "×", "÷", "%"],
    },
    { label: "B", value: 12, type: "number", min: -1000000000000, max: 1000000000000 },
  ],
  run: ([a, m, b]) => {
    check(m < 3 || b !== 0);
    return fmt([a + b, a - b, a * b, a / b, a % b][m], 9);
  },
  view: "",
};
