![Maytham Alknani • Web development, IT support and creative tools](lab/cover.svg)

# Maytham’s toolbox

**60 small browser projects in English, Arabic and German.** Compare two inventory lists, turn a spreadsheet into JSON, or work out when a Berlin meeting starts in Baghdad. The tools work locally, without an account or a build step.

[**Download the collection**](https://github.com/sq5545/sq5545.github.io/archive/refs/heads/main.zip) · [All 60 projects](lab/README.md) · [My portfolio](https://maytham-portfolio-v2.berlin-kiez-ick.workers.dev/) · [GitHub](https://github.com/sq5545)

## Try a project

Extract the ZIP and open `lab/index.html`. Every tool starts with an editable example. Change a field to see the result and copy it or save it as a file.

| Project | Example | Result |
| :--- | :--- | :--- |
| [Night shift](lab/projects/night-shift/project.js) | 22:00 to 06:00, with a 30-minute break | 7.5 hours |
| [Arabic cleanup](lab/projects/arabic-clean/project.js) | مَــرْحَبًا | مرحبا |
| [Stock alert](lab/projects/reorder/project.js) | 8 units a day, 7 days to deliver, 16 in reserve | Reorder at 72 units |
| [Gradient lab](lab/projects/gradient/project.js) | Two colors at 120° | A live preview and CSS you can paste |
| [CSV to JSON](lab/projects/csv-records/project.js) | A quoted product name containing a comma | One intact field in a JSON object |
| [Beat delay](lab/projects/beat-delay/project.js) | Quarter note at 120 BPM | 500 ms |

## About this work

I’m Maytham Alknani, a frontend developer in Berlin with a background in IT support. My starting point is often a question someone has to answer over and over. How many cartons do we need? Which items disappeared from the new list? What time does that shift actually end?

These projects share an interface so people can switch languages and tools without learning a new layout. Each has its own [source folder](lab/projects) and example. Run `node --test lab/test.cjs` to check the examples and edge cases.

The [IT incident board](lageboard.js) is a separate German-language demo. Open `index.html` and choose **IT-Lageboard** to filter sample incidents, update their status and follow the totals.

### بالعربية

جمعت هنا ٦٠ أداة لمهام تتكرر كل يوم، من ترتيب القوائم إلى حساب ساعات الدوام. [حمّل المجموعة](https://github.com/sq5545/sq5545.github.io/archive/refs/heads/main.zip) وفكّ الضغط، ثم افتح `lab/index.html` واختر العربية. تقدر تجرّب كل أداة ببيانات جاهزة أو تدخل بياناتك بنفسك.

### Auf Deutsch

Die Sammlung enthält 60 kleine Werkzeuge für Texte, Entwicklung, Gestaltung, Zeitplanung, Alltag und Medien. Öffne nach dem Entpacken `lab/index.html` und wähle Deutsch. Alle Berechnungen laufen direkt im Browser.
