"use strict";
let lang = "en";
const tr = (s) => s.split("|")[["en", "ar", "de"].indexOf(lang)] ?? s.split("|")[0];
const check = (condition, message) => {
  if (!condition) throw new Error(message || "input");
};
const fmt = (x, d = 5) => {
  check(Number.isFinite(x));
  return new Intl.NumberFormat(lang === "ar" ? "ar-IQ-u-nu-arab" : lang, {
    maximumFractionDigits: d,
    useGrouping: false,
  }).format(x);
};
const rows = (...entries) =>
  entries.map(([key, x]) => tr(key) + " · " + (typeof x === "number" ? fmt(x) : x)).join("\n");
const words = (s) => s.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’]*/gu) || [];
const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;
const graphemes = (s) =>
  segmenter ? Array.from(segmenter.segment(s), (x) => x.segment) : Array.from(s);
const list = (s) =>
  s
    .split("\n")
    .map((v) => v.trim())
    .filter(Boolean);
const latin = (s) => s.replace(/[٠-٩۰-۹]/g, (c) => c.charCodeAt(0) % 16);
const number = (raw) => {
  const s = latin(String(raw).trim()).replace(/[٫,]/g, ".");
  check(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s) && Number.isFinite(+s));
  return Number(s);
};
const pad = (x) => String(x).padStart(2, "0");
const clock = (m) =>
  pad(Math.floor(m / 60) % 24) +
  ":" +
  pad(m % 60) +
  (m >= 1440 ? " (+" + Math.floor(m / 1440) + ")" : "");
const duration = (mins) => {
  if (lang === "ar") {
    const seconds = Math.round(mins * 60);
    const parts = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
    const units = ["hour", "minute", "second"];
    return (
      parts
        .map((value, i) =>
          value
            ? new Intl.NumberFormat("ar-IQ-u-nu-arab", {
                style: "unit",
                unit: units[i],
                unitDisplay: "long",
              }).format(value)
            : "",
        )
        .filter(Boolean)
        .join(" و") || "٠ ثانية"
    );
  }
  const s = Math.round(mins * 60);
  return (
    [
      [Math.floor(s / 3600), "h|ساعة|Std."],
      [Math.floor(s / 60) % 60, "min|دقيقة|Min."],
      [s % 60, "s|ثانية|Sek."],
    ]
      .filter(([v]) => v)
      .map(([v, u]) => fmt(v) + " " + tr(u))
      .join(" ") || tr("0 s|٠ ثانية|0 Sek.")
  );
};
const iso = (d) => new Date(d).toISOString().split("T")[0];
const rgb = (s) =>
  s
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16));
const hex = (v) =>
  "#" +
  v
    .map((x) => Math.round(x).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
function parseField(field, value) {
  const { type, min, max, options } = field;
  if (type === "optional") return value;
  check(value.trim().length && value.length <= 50000);
  switch (type) {
    case "date": {
      const d = Date.parse(value + "T00:00:00Z");
      check(Number.isFinite(d) && iso(d) === value);
      return d;
    }
    case "time": {
      const [h, m] = value.split(":").map(Number);
      check(/^\d\d:\d\d$/.test(value) && h < 24 && m < 60);
      return h * 60 + m;
    }
    case "number":
    case "integer":
    case "select": {
      const x = number(value);
      if (type === "select") {
        check(Number.isInteger(x) && x >= 0 && x < options.length);
        return x;
      }
      check((type !== "integer" || Number.isSafeInteger(x)) && x >= min && x <= max, "bounds");
      return x;
    }
    case "color":
      check(/^#[a-f\d]{6}$/i.test(value));
      return value;
    default:
      return value.replace(/\r\n?/g, "\n");
  }
}
function calculate(tool, values) {
  const input = tool.fields.map((field, i) => parseField(field, String(values[i])));
  const out = tool.run(input);
  check(typeof out === "string" && out.length < 3000000);
  return { input, out };
}
