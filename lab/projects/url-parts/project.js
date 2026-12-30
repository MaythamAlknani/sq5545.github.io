// URL inspector • sample values and transformation
const project = {
  group: 1,
  id: "url-parts",
  name: "URL inspector|تفكيك الروابط|URL-Analyse",
  desc: "Inspect a web address and its query fields without visiting it.|اقرأ مكونات الرابط ومعاملاته دون فتحه.|Lies Pfad und Parameter, ohne die URL aufzurufen.",
  icon: "link",
  fields: [{ label: "URL", value: "https://example.org/books?lang=ar&page=3#intro", type: "text" }],
  run: ([s]) => {
    const u = new URL(s);
    check(["https:", "http:"].includes(u.protocol));
    return [u.origin, u.pathname, ...Array.from(u.searchParams, ([k, v]) => k + " = " + v), u.hash]
      .filter(Boolean)
      .join("\n");
  },
  view: "",
};
