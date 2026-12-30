// Shared availability • sample values and transformation
const project = {
  group: 3,
  id: "meeting-window",
  name: "Shared availability|وقت مشترك|Gemeinsame Zeit",
  desc: "Find the overlap of two schedules on the same day.|استخرج وقت التفرغ المشترك لجدولين في نفس اليوم.|Finde die Überschneidung zweier Zeitfenster am selben Tag.",
  icon: "overlap",
  fields: [
    { label: "Start|البداية|Beginn", value: "09:00", type: "time" },
    { label: "End|النهاية|Ende", value: "17:00", type: "time" },
    { label: "Second start|بداية الفترة الثانية|Zweiter Beginn", value: "15:30", type: "time" },
    { label: "Second end|نهاية الفترة الثانية|Zweites Ende", value: "19:00", type: "time" },
  ],
  run: ([a, b, c, d]) => {
    check(a < b && c < d);
    const x = Math.max(a, c),
      y = Math.min(b, d);
    return x < y
      ? clock(x) + " – " + clock(y) + "\n" + duration(y - x)
      : tr("No overlap|لا يوجد وقت مشترك|Keine Überschneidung");
  },
  view: "",
};
