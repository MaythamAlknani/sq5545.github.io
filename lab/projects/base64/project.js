// Base64 codec • sample values and transformation
const project = {
  group: 1,
  id: "base64",
  name: "Base64 codec|ترميز Base64|Base64-Konverter",
  desc: "Encode or decode UTF-8 text including emoji.|رمّز النص العربي والرموز التعبيرية أو فك ترميزها.|Kodiere oder dekodiere UTF-8-Text mit Emojis.",
  icon: "binary",
  fields: [
    { label: "Text|النص|Text", value: "Hello", type: "area" },
    {
      label: "Mode|الوضع|Modus",
      value: "0",
      type: "select",
      options: ["Encode|ترميز|Kodieren", "Decode|فك الترميز|Dekodieren"],
    },
  ],
  run: ([s, m]) =>
    m
      ? new TextDecoder("utf-8", { fatal: true }).decode(
          Uint8Array.from(atob(s), (x) => x.charCodeAt(0)),
        )
      : btoa(Array.from(new TextEncoder().encode(s), (x) => String.fromCharCode(x)).join("")),
  view: "",
};
