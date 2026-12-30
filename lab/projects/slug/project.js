// URL slug maker • sample values and transformation
const project = {
  group: 0,
  id: "slug",
  name: "URL slug maker|توليد اسم للرابط|URL-Kürzel",
  desc: "Turn multilingual titles into readable URL segments.|حوّل عناوين بلغات مختلفة إلى مسارات روابط مقروءة.|Erstelle lesbare URL-Pfade aus mehrsprachigen Titeln.",
  icon: "link",
  fields: [{ label: "Titles|العناوين|Titel", value: "My first project!\nأدوات ميثم", type: "area" }],
  run: ([s]) =>
    list(s)
      .map((v) =>
        v
          .normalize("NFC")
          .toLowerCase()
          .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
          .replace(/^-|-$/g, ""),
      )
      .join("\n"),
  view: "",
};
