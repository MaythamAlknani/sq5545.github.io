// Frames to time • sample values and transformation
const project = {
  group: 5,
  id: "frame-count",
  name: "Frames to time|زمن الإطارات|Frames in Zeit",
  desc: "Convert a frame count to hours, minutes, seconds and milliseconds.|حوّل عدد الإطارات إلى ساعات ودقائق وثوانٍ ومللي ثانية.|Rechne Einzelbilder in Stunden, Minuten, Sekunden und Millisekunden um.",
  icon: "film",
  fields: [
    { label: "Frames|الإطارات|Frames", value: 3125, type: "integer", min: 0, max: 1000000000 },
    { label: "FPS", value: 25, type: "number", min: 0.1, max: 1000 },
  ],
  run: ([k, f]) => {
    const ms = Math.round((1000 * k) / f);
    return (
      [Math.floor(ms / 3600000), Math.floor(ms / 60000) % 60, Math.floor(ms / 1000) % 60]
        .map(pad)
        .join(":") +
      "." +
      String(ms % 1000).padStart(3, "0")
    );
  },
  view: "",
};
