// Shift calculator • sample values and transformation
const project = {
  group: 3,
  id: "night-shift",
  name: "Shift calculator|ساعات الدوام|Schichtdauer",
  desc: "Count working time across midnight after breaks.|احسب ساعات العمل بعد خصم الاستراحة حتى لو امتدت لليوم التالي.|Berechne Arbeitszeit über Mitternacht abzüglich Pause.",
  icon: "moon",
  fields: [
    { label: "Start|البداية|Beginn", value: "22:00", type: "time" },
    { label: "End|النهاية|Ende", value: "06:00", type: "time" },
    {
      label: "Break (min)|الاستراحة بالدقائق|Pause (min)",
      value: 30,
      type: "number",
      min: 0,
      max: 1440,
    },
  ],
  run: ([a, b, c]) => {
    check(a !== b);
    const m = ((b - a + 1440) % 1440) - c;
    check(m >= 0);
    return duration(m) + "\n" + fmt(m / 60, 3) + tr(" h| ساعة| Std.");
  },
  view: "",
};
