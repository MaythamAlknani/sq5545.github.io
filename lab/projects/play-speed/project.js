// Playback time • sample values and transformation
const project = {
  group: 5,
  id: "play-speed",
  name: "Playback time|وقت المشاهدة|Abspieldauer",
  desc: "Compare watching time at different playback speeds.|احسب مدة المشاهدة والفرق عند تغيير السرعة.|Vergleiche Laufzeit und Zeitgewinn bei anderer Geschwindigkeit.",
  icon: "play",
  fields: [
    { label: "Minutes|الدقائق|Minuten", value: 90, type: "number", min: 0.000001, max: 1000000000000 },
    { label: "Speed ×|السرعة ×|Tempo ×", value: 1.5, type: "number", min: 0.1, max: 16 },
  ],
  run: ([m, r]) =>
    rows(
      ["Playback (min)|المشاهدة بالدقائق|Laufzeit (min)", m / r],
      ["Minutes saved|الدقائق الموفرة|Gesparte Minuten", m - m / r],
    ),
  view: "",
};
