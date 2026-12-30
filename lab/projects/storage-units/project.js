// Storage units • sample values and transformation
const project = {
  group: 5,
  id: "storage-units",
  name: "Storage units|وحدات التخزين|Speichereinheiten",
  desc: "Compare decimal and binary units for a single file.|قارن الوحدات العشرية والثنائية لنفس الملف.|Vergleiche dezimale und binäre Einheiten einer Datei.",
  icon: "drive",
  fields: [
    { label: "Value|القيمة|Wert", value: 1, type: "number", min: 0, max: 1000000000000 },
    {
      label: "Unit|الوحدة|Einheit",
      value: "0",
      type: "select",
      options: ["GiB", "GB", "MiB", "MB", "KiB", "kB", "B"],
    },
  ],
  run: ([x, m]) => {
    const units = [1073741824, 1e9, 1048576, 1e6, 1024, 1000, 1];
    return ["GiB", "GB", "MiB", "MB", "KiB", "kB", "B"]
      .map((u, i) => fmt((x * units[m]) / units[i], 9) + " " + u)
      .join("\n");
  },
  view: "",
};
