# colostrum-math

Small, dependency-free JavaScript for the arithmetic people do on the back of a receipt when they buy colostrum powder:

- how many servings are in the jar,
- which day the jar runs out,
- what one serving costs,
- how many grams of IgG a serving holds, and what a gram of IgG costs, when the label or the certificate of analysis lists an IgG percentage.

Comparing two jars by cost per gram of IgG is often fairer than comparing sticker prices, because jar sizes and IgG levels vary a lot from brand to brand.

## Install

```sh
npm install colostrum-math
```

## Use

```js
const cm = require('colostrum-math');

cm.servingsPerJar(120, 2);                  // 60
cm.runoutDate(120, 2, '2026-12-01');        // '2027-01-30'
cm.costPerServing(79.99, 120, 2);           // 1.33
cm.iggGrams(2, 25);                         // 0.5  (grams of IgG in a 2 g serving at 25 %)
cm.costPerGramIgg(79.99, 120, 25);          // 2.67
cm.scoopsFor(2, 0.75);                      // 2.75 (rounded to a quarter scoop)

cm.compare([
  { name: 'Jar A', price: 60, jarGrams: 100, iggPercent: 20 },
  { name: 'Jar B', price: 50, jarGrams: 100, iggPercent: 30 },
]);
// [ { name: 'Jar B', costPerGramIgg: 1.67 }, { name: 'Jar A', costPerGramIgg: 3 } ]
```

Every function checks its input and throws `RangeError` on zero, negative or non-numeric values, and on IgG percentages outside 0–100.
The IgG numbers above are examples, not the IgG level of any particular product.

## Command line

```sh
npx colostrum-math --jar 120 --serving 2 --price 79.99 --igg 25 --opened 2026-12-01 --scoop 1
```

```
servings per jar:   60
runs out on:        2027-01-30
cost per serving:   $1.33
IgG per serving:    0.5 g
cost per g of IgG:  $2.67
scoops per serving: 2
```

`--per-day` sets daily use when it differs from one serving; `--opened` defaults to today.

## Where the numbers come from

Use the serving size and IgG percentage printed on your own label. If you are not sure what "serving size", "IgG %" or "first milking" mean on a label, the BIOMIXA guide [how to read a colostrum label](https://biomixa.com/blogs/news/reading-a-colostrum-label) walks through each line.

Maintained by BIOMIXA, a small colostrum brand in Irvine, California. The same functions are also published for Python as `colostrum-math` on Anaconda.org.

## Not advice

This package only does arithmetic. It is not dosing or medical advice: use the serving size printed on your label and talk to your doctor, especially if pregnant, nursing or allergic to dairy.

## License

MIT
