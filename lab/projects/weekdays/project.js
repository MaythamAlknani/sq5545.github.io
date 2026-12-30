// Working days • sample values and transformation
const project = {
  group: 3,
  id: "weekdays",
  name: "Working days|أيام الدوام|Arbeitstage",
  desc: "Count weekdays including both dates, ignoring holidays.|احسب أيام العمل شاملة الطرفين دون استثناء العطل الرسمية.|Zähle Arbeitstage inklusive beider Daten, ohne Feiertagsabzug.",
  icon: "brief",
  fields: [
    { label: "Start|البداية|Beginn", value: "2026-03-02", type: "date" },
    { label: "End|النهاية|Ende", value: "2026-03-09", type: "date" },
    {
      label: "Days off|العطلة الأسبوعية|Wochenende",
      value: "0",
      type: "select",
      options: ["Sat / Sun|السبت والأحد|Sa / So", "Fri / Sat|الجمعة والسبت|Fr / Sa"],
    },
  ],
  run: ([a, b, m]) => {
    check(b >= a);
    const count = (b - a) / 86400000 + 1,
      first = new Date(a).getUTCDay();
    let k = Math.floor(count / 7) * 5;
    for (let i = 0; i < count % 7; i++) if (!(m ? [5, 6] : [6, 0]).includes((first + i) % 7)) k++;
    return rows(
      ["Working days|أيام العمل|Arbeitstage", k],
      ["Days off|أيام العطلة|Freie Tage", count - k],
    );
  },
  view: "",
};
