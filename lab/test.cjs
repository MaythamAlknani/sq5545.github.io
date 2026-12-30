// Run from the repository root with node --test lab/test.cjs
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
const env = { TextEncoder, TextDecoder, URL, atob, btoa };
const projects = vm.runInNewContext(read("catalog.js") + "\ncatalog");
const examples = JSON.parse(read("examples.json"));
const core = read("core.js");
function load(id) {
  const file = read("projects/" + id + "/project.js");
  return vm.runInNewContext(
    core +
      "\n" +
      file +
      "\n({project,compute:(values,locale)=>{lang=locale;return calculate(project,values).out}})",
    { ...env },
  );
}
function run(id, values, lang = "en") {
  return load(id).compute(values, lang);
}
test("Each entry has a unique path and a runnable page", () => {
  assert.equal(projects.length, 60);
  assert.equal(new Set(projects.map((p) => p.id)).size, 60);
  for (const p of projects)
    assert.match(read("projects/" + p.id + "/index.html"), /project\.js/);
});
for (const { id, name } of projects) {
  test(id + " · example and localized outputs", () => {
    const { project, compute } = load(id);
    assert.equal(project.id, id);
    assert.equal(project.name, name);
    const input = project.fields.map((f) => f.value);
    const result = compute(input, "en");
    assert.ok(result.includes(examples[id]), result);
    for (const lang of ["ar", "de"])
      assert.ok(compute(input, lang).trim().length > 0);
  });
}
test("Weekend rules, leap day and overnight work", () => {
  assert.match(
    run("weekdays", ["2024-02-29", "2024-03-01", 1]),
    /Working days · 1/,
  );
  assert.equal(run("date-offset", ["2024-02-28", 1]), "2024-02-29");
  assert.match(run("night-shift", ["23:45", "00:45", 15]), /45 min/);
  assert.throws(() => run("night-shift", ["08:00", "09:00", 85]));
});
test("Arabic digits and mixed direction text", () => {
  assert.equal(run("calculator", ["١٠", 3, "٢"], "ar"), "٥");
  assert.equal(
    run("digit-switch", ["طلب ABC-123 بقيمة ٢٥ د.ع", 2]),
    "طلب ABC-۱۲۳ بقيمة ۲۵ د.ع",
  );
  assert.equal(run("arabic-clean", ["مَــرْحَبًا", 0]), "مرحبا");
  assert.throws(() => run("calculator", [3, 3, 0]));
});
test("Literal replacement, emoji and encodings", () => {
  const text = "أهلاً 🌍";
  assert.equal(run("base64", [run("base64", [text, 0]), 1]), text);
  assert.equal(run("phrase-swap", ["$a$a", "$a", ""]), "");
  assert.throws(() => run("url-codec", ["%zz", 1]));
});
test("CSV handles quoted newlines, escapes and rejects ambiguous headers", () => {
  const csv = 'name,value\n"a""b","1\n2"';
  assert.deepEqual(JSON.parse(run("csv-records", [csv, 0])), [
    { name: 'a"b', value: "1\n2" },
  ]);
  assert.throws(() => run("csv-records", ["a,a\n1,2", 0]));
});
test("Contrast endpoints and grid constraints", () => {
  assert.equal(run("contrast", ["#ffffff", "#000000"]), "21 ∶ 1");
  assert.equal(run("contrast", ["#123456", "#123456"]), "1 ∶ 1");
  assert.throws(() => run("column-grid", [70, 5, 20, 20]));
});
