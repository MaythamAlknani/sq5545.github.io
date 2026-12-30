// Number summary • sample values and transformation
const project = {
  group: 4,
  id: "data-summary",
  name: "Number summary|ملخص البيانات|Zahlenüberblick",
  desc: "Find mean, median, range and total for a column of numbers.|احسب المتوسط والوسيط والمدى والمجموع لعمود أرقام.|Finde Mittelwert, Median, Spannweite und Summe einer Zahlenreihe.",
  icon: "bars",
  fields: [
    {
      label: "Numbers on separate lines|كل رقم بسطر|Eine Zahl pro Zeile",
      value: "15\n10\n32\n9\n16",
      type: "area",
    },
  ],
  run: ([s]) => {
    const xs = list(s)
        .map(number)
        .sort((a, b) => a - b),
      k = xs.length,
      sum = xs.reduce((a, b) => a + b, 0);
    check(k);
    return rows(
      ["Count|العدد|Anzahl", k],
      ["Sum|المجموع|Summe", sum],
      ["Mean|المتوسط|Mittelwert", sum / k],
      ["Median|الوسيط|Median", (xs[Math.floor(k / 2)] + xs[Math.floor((k - 1) / 2)]) / 2],
      ["Range|المدى|Spannweite", xs[k - 1] - xs[0]],
    );
  },
  view: "",
};
