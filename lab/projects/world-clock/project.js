// World meeting time • sample values and transformation
const project = {
  group: 3,
  id: "world-clock",
  name: "World meeting time|مواعيد المدن|Weltzeit",
  desc: "Convert one UTC appointment to six cities on that date.|حوّل موعداً بالتوقيت العالمي إلى توقيت ست مدن في نفس التاريخ المرجعي.|Zeige einen UTC-Termin in sechs Städten mit Ortsdatum.",
  icon: "globe",
  fields: [
    { label: "UTC", value: "2026-03-02", type: "date" },
    { label: "UTC", value: "12:00", type: "time" },
  ],
  run: ([d, t]) =>
    ["Asia/Baghdad", "Europe/Berlin", "Asia/Dubai", "Europe/London", "America/New_York", "Asia/Tokyo"]
      .map(
        (z) =>
          z.split("/")[1].replace("_", " ") +
          "  " +
          new Intl.DateTimeFormat(lang, {
            timeZone: z,
            month: "short",
            day: "numeric",
            hourCycle: "h23",
            hour: "2-digit",
            minute: "2-digit",
          }).format(d + t * 60000),
      )
      .join("\n"),
  view: "",
};
