"use strict";
const categories = [
  "Text|النصوص|Text",
  "Developer|البرمجة|Entwicklung",
  "Design|التصميم|Design",
  "Time|الوقت|Zeit",
  "Everyday|الحياة اليومية|Alltag",
  "Media|الوسائط|Medien",
];
const toolsTitle = "Maytham’s toolbox|أدوات ميثم|Maythams Tools";
const repo = "https://github.com/sq5545/sq5545.github.io/tree/main/lab/";
const base = typeof project !== "undefined" ? "../../" : "./";
const single = typeof embedded !== "undefined";
const root = document.querySelector("main");
function read(key, def) {
  try {
    return localStorage.getItem("maytham." + key) || def;
  } catch {
    return def;
  }
}
function write(key, value) {
  try {
    localStorage.setItem("maytham." + key, value);
  } catch {}
}
const languages = ["en", "ar", "de"];
const requested = new URLSearchParams(location.search).get("lang");
lang = [requested, read("lang", ""), navigator.language.slice(0, 2), "en"].find((l) =>
  languages.includes(l),
);
let saved = new Set(read("stars", "").split(",").filter(Boolean));
let query = "",
  category = -1,
  current,
  values = [];
const link = (id) =>
  single ? "#" + id : base + (id ? "projects/" + id + "/" : "") + "index.html?lang=" + lang;
const byId = (id) => document.getElementById(id);
function star(id) {
  const on = saved.has(id);
  return (
    '<button class="star" type="button" aria-pressed="' +
    on +
    '" data-star="' +
    id +
    '" aria-label="' +
    tr("Favorite|المفضلة|Favorit") +
    " · " +
    tr(catalog.find((t) => t.id === id).name) +
    '">' +
    icon("star") +
    "</button>"
  );
}
function badge(t) {
  return '<span class="badge c' + t.group + '">' + icon(t.icon) + "</span>";
}
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  current = single
    ? embedded.find((x) => x.id === location.hash.slice(1))
    : typeof project !== "undefined"
      ? project
      : null;
  const select =
    '<label class="locale">' +
    icon("globe") +
    '<select id="lang" aria-label="Language / اللغة / Sprache">' +
    ["English", "العربية", "Deutsch"]
      .map((l, i) => '<option value="' + languages[i] + '">' + l + "</option>")
      .join("") +
    "</select></label>";
  document.querySelector("header").innerHTML =
    '<a href="' +
    link("") +
    '" dir="ltr" class="brand"><i></i>Maytham Alknani</a><nav>' +
    select +
    '<a class="source" href="' +
    repo +
    (current ? "projects/" + current.id + "/" : "") +
    '">' +
    icon("github") +
    "<span>GitHub</span></a></nav>";
  byId("lang").value = lang;
  byId("lang").onchange = (e) => {
    if (current) values = getValues();
    lang = e.target.value;
    write("lang", lang);
    const u = new URL(location.href);
    u.searchParams.set("lang", lang);
    try {
      history.replaceState(null, "", u);
    } catch {}
    render();
  };
  document.querySelector("footer").innerHTML =
    '<span dir="ltr">Maytham Alknani</span><a href="https://github.com/sq5545" dir="ltr">@sq5545</a>';
  document.title = tr(current ? current.name : toolsTitle) + " • Maytham Alknani";
  if (current) showTool(current);
  else library();
}
function filters() {
  byId("filters").innerHTML = [...categories.map((s, i) => [i, s])]
    .reduce((a, t) => a.concat([t]), [[-1, "All|الكل|Alle"]])
    .concat([[6, "Favorites|المفضلة|Favoriten"]])
    .map(
      ([i, k]) =>
        '<button data-group="' +
        i +
        '" aria-pressed="' +
        (i === category) +
        '">' +
        (i === 6 ? icon("star") : "") +
        tr(k) +
        "</button>",
    )
    .join("");
}
function library() {
  root.innerHTML =
    '<section class="hero"><div><h1>' +
    tr(toolsTitle) +
    "</h1><p>" +
    tr(
      "60 tools for everyday tasks. Your input stays in your browser.|٦٠ أداة لمهامك اليومية. مدخلاتك تبقى في متصفحك.|60 Helfer für den Alltag. Deine Eingaben bleiben im Browser.",
    ) +
    '</p><label class="search">' +
    icon("search") +
    '<input id="find" dir="auto" type="search" autocomplete="off" maxlength="80"><kbd>/</kbd></label></div><img class="keys" alt="" src="' +
    (single ? embeddedArt : base + "keys.svg") +
    '"></section><div id="filters"></div><div class="summary"><h2 id="heading"></h2><span role="status" id="count"></span></div><section id="items"></section>';
  const field = byId("find");
  field.placeholder = tr("Search tools or keywords|ابحث عن أداة أو كلمة|Tools suchen, z. B. JSON");
  field.setAttribute("aria-label", field.placeholder);
  field.value = query;
  field.oninput = () => {
    query = field.value;
    cards();
  };
  filters();
  cards();
}
const norm = (s) =>
  s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[إأآ]/g, "ا");
function cards() {
  const tokens = norm(query).trim().split(/\s+/);
  const featured = [
    "gradient",
    "word-meter",
    "world-clock",
    "csv-records",
    "calculator",
    "beat-delay",
    "reorder",
    "arabic-clean",
    "shadow",
  ];
  const ordered =
    category < 0
      ? [
          ...featured.map((id) => catalog.find((t) => t.id === id)),
          ...catalog.filter((t) => !featured.includes(t.id)),
        ]
      : catalog;
  const all = ordered.filter(
    (t) =>
      (category < 0 || category === t.group || (category === 6 && saved.has(t.id))) &&
      tokens.every((q) => norm([t.name, t.desc, t.id, categories[t.group]].join(" ")).includes(q)),
  );
  byId("heading").textContent = tr(
    category === 6
      ? "Favorites|المفضلة|Favoriten"
      : category < 0
        ? "All tools|كل الأدوات|Alle Werkzeuge"
        : categories[category],
  );
  byId("count").textContent = fmt(all.length) + " / " + fmt(catalog.length);
  byId("items").innerHTML =
    all
      .map(
        (t) =>
          '<article><a class="card" href="' +
          link(t.id) +
          '">' +
          badge(t) +
          "<div><h3>" +
          tr(t.name) +
          "</h3><p>" +
          tr(t.desc) +
          "</p></div></a>" +
          star(t.id) +
          "</article>",
      )
      .join("") ||
    '<div class="empty"><p>' +
      tr(
        category === 6 && !saved.size
          ? "Use the star to save a tool here.|اضغط النجمة لحفظ أدواتك هنا.|Speichere Werkzeuge über den Stern."
          : "No results. Try a different keyword.|ما لقينا نتيجة. جرّب كلمة ثانية.|Kein Treffer. Versuche ein anderes Wort.",
      ) +
      '</p><button data-group="-1">' +
      tr("Show all|عرض الكل|Alle anzeigen") +
      "</button></div>";
}
function getValues() {
  return Array.from(document.querySelectorAll(".field"), (el) => el.value);
}
function showTool(t) {
  const controls = t.fields
    .map((field, i) => {
      const { type, label, options, min, max } = field;
      const tag = type === "area" ? "textarea" : type === "select" ? "select" : "input";
      const numeric = ["number", "integer"].includes(type);
      const hint = numeric
        ? ' <small dir="ltr">' +
          (type === "integer" ? "ℤ " : "") +
          (min > 0 && min < 0.001 ? "&gt; 0" : "≥ " + fmt(min)) +
          (max < 100000 ? " · ≤ " + fmt(max) : "") +
          "</small>"
        : "";
      return (
        '<label class="control"><span>' +
        tr(label) +
        hint +
        "</span><" +
        tag +
        ' id="f' +
        i +
        '" class="field" dir="' +
        (type === "select"
          ? document.documentElement.dir
          : numeric || ["date", "time", "color"].includes(type)
            ? "ltr"
            : "auto") +
        '" ' +
        (tag === "input"
          ? 'type="' + (["date", "time", "color"].includes(type) ? type : "text") + '" '
          : "") +
        (numeric ? 'inputmode="decimal" ' : "") +
        'autocomplete="off" spellcheck="false" maxlength="50000">' +
        (options
          ? options.map((v, k) => '<option value="' + k + '">' + tr(v) + "</option>").join("")
          : "") +
        (tag === "input" ? "" : "</" + tag + ">") +
        "</label>"
      );
    })
    .join("");
  root.innerHTML =
    '<a href="' +
    link("") +
    '" class="back">' +
    icon("back") +
    tr(toolsTitle) +
    '</a><section class="title">' +
    badge(t) +
    "<div><h1>" +
    tr(t.name) +
    "</h1><p>" +
    tr(t.desc) +
    "</p></div>" +
    star(t.id) +
    '</section><div class="bench"><section class="inputs"><div class="row"><h2>' +
    tr("Inputs|المدخلات|Eingaben") +
    '</h2><button id="sample">' +
    icon("repeat") +
    tr("Load example|استعادة المثال|Beispiel laden") +
    "</button></div>" +
    controls +
    '</section><section class="result"><div class="row"><h2>' +
    tr("Live result|النتيجة المباشرة|Ergebnis") +
    '</h2><button id="copy">' +
    icon("copy") +
    tr("Copy|نسخ|Kopieren") +
    '</button></div><div id="visual"></div><pre id="result" aria-live="polite" dir="auto"></pre><div class="row"><button id="save">' +
    icon("download") +
    tr("Save file|حفظ الملف|Datei speichern") +
    '</button><span role="status" id="status"></span></div></section></div><p class="note">' +
    tr(
      "Calculation runs locally. Only language and favorites are saved.|تجري المعالجة داخل متصفحك. نحفظ اللغة والمفضلة فقط.|Die Berechnung läuft lokal. Nur Sprache und Favoriten werden gespeichert.",
    ) +
    "</p>";
  const fill = () => {
    t.fields.forEach((f, i) => {
      byId("f" + i).value = values[i] ?? f.value;
    });
    update();
  };
  byId("sample").onclick = () => {
    values = [];
    fill();
  };
  document.querySelector(".inputs").oninput = update;
  byId("copy").onclick = async () => {
    const el = byId("result");
    try {
      await navigator.clipboard.writeText(el.textContent);
      byId("status").textContent = tr("Copied|تم النسخ|Kopiert");
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(el);
      byId("status").textContent = tr("Press Ctrl/Cmd+C|اضغط Ctrl/Cmd+C|Strg/Cmd+C drücken");
    }
  };
  byId("save").onclick = () => {
    const a = document.createElement("a"),
      file = new Blob([byId("result").textContent], { type: "text/plain;charset=utf-8" });
    a.href = URL.createObjectURL(file);
    a.download =
      t.id +
      (["json-pretty", "csv-records"].includes(t.id)
        ? ".json"
        : t.id === "markdown-table"
          ? ".md"
          : ".txt");
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  fill();
}
function update() {
  const el = byId("result"),
    v = byId("visual");
  v.replaceChildren();
  v.className = "";
  byId("status").textContent = "";
  document.querySelectorAll(".field").forEach((f) => f.removeAttribute("aria-invalid"));
  let failed = false;
  try {
    const inputs = getValues();
    const { out, input } = calculate(current, inputs);
    el.textContent = out || tr("Empty output|النتيجة فارغة|Leeres Ergebnis");
    failed = !out;
    if (current.view) preview(v, current.view, input, out);
  } catch (e) {
    failed = true;
    let invalid = false;
    current.fields.forEach((f, i) => {
      try {
        parseField(f, byId("f" + i).value);
      } catch {
        invalid = true;
        byId("f" + i).setAttribute("aria-invalid", "true");
      }
    });
    el.textContent = tr(
      invalid
        ? "Check the highlighted fields and allowed ranges.|راجع الحقول المحددة والحدود المسموحة.|Prüfe die markierten Felder und Wertebereiche."
        : current.id === "json-pretty"
          ? "Invalid JSON. Check quotes, commas and brackets.|تحقّق من علامات الاقتباس والفواصل والأقواس في JSON.|Prüfe Anführungszeichen, Kommas und Klammern im JSON."
          : "Check the format and the combination of values. See the example.|راجع صيغة المدخلات وتوافقها أو استعد المثال.|Prüfe das Format und die Wertekombination anhand des Beispiels.",
    );
  }
  byId("copy").disabled = byId("save").disabled = failed;
  el.classList.toggle("error", failed);
}
function preview(v, kind, [a, b, c, d], out) {
  v.className = kind;
  const block = () => v.appendChild(document.createElement("span"));
  if (kind === "palette")
    out.split("\n").forEach((s) => {
      const x = block();
      x.style.background = s;
      x.title = s;
    });
  if (kind === "gradient")
    block().style.background = "linear-gradient(" + c + "deg," + a + "," + b + ")";
  if (kind === "contrast" || kind === "swatch") {
    const x = block();
    x.style.background = kind === "contrast" ? b : a;
    if (kind === "contrast") {
      x.style.color = a;
      x.textContent = "Aa أب 123";
    }
  }
  if (kind === "shadow") block().style.boxShadow = out.slice(12, -1);
  if (kind === "aspect") {
    const x = block();
    x.style.aspectRatio = a + "/" + b;
    x.style.width = Math.min(240, (110 * a) / b) + "px";
  }
  if (kind === "grid") {
    for (let j = 0; j < b; j++) block();
    v.style.gap = Math.min((c / a) * 100, 5) + "%";
  }
  if (kind === "type") {
    for (let i = -1; i <= 2; i++) {
      const x = block();
      x.style.fontSize = Math.min(a * b ** i, 48) + "px";
      x.textContent = tr("Aa|أب|Aa");
    }
  }
}
root.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  const { star: id, group } = button.dataset;
  if (id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    write("stars", [...saved].join(","));
    if (category === 6 && !current) cards();
    else button.setAttribute("aria-pressed", saved.has(id));
  }
  if (group !== undefined) {
    category = Number(group);
    query = "";
    byId("find").value = "";
    filters();
    cards();
    byId("filters")
      .querySelector('[data-group="' + group + '"]')
      .focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !current && e.target !== byId("find") && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    byId("find").focus();
  }
});
if (single)
  window.addEventListener("hashchange", () => {
    values = [];
    render();
    scrollTo(0, 0);
  });
render();
