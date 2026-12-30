// Arabic cleanup • sample values and transformation
const project = {
  group: 0,
  id: "arabic-clean",
  name: "Arabic cleanup|تهذيب النص العربي|Arabischen Text bereinigen",
  desc: "Remove elongation and optional vowel marks from Arabic text.|أزل التطويل والتشكيل من النص مع الحفاظ على الهمزات.|Entferne Dehnstriche und optional Vokalzeichen.",
  icon: "arabic",
  fields: [
    { label: "Text|النص|Text", value: "مَــرْحَبًا بِكُمْ فِي بَغْدَاد", type: "area" },
    {
      label: "Mode|الوضع|Modus",
      value: "0",
      type: "select",
      options: [
        "Elongation and vowels|التطويل والتشكيل|Dehnstriche und Vokalzeichen",
        "Elongation only|التطويل فقط|Nur Dehnstriche",
      ],
    },
  ],
  run: ([s, m]) => {
    const clean = s.normalize("NFC").replace(/\u0640/g, "");
    return m ? clean : clean.replace(/[\u064B-\u0652\u0670]/g, "");
  },
  view: "",
};
