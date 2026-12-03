'use strict';
/**
 * colostrum-math — small, dependency-free arithmetic for colostrum powder labels.
 *
 * Kitchen math on numbers printed on a supplement label: servings per jar,
 * the day a jar runs out, cost per serving and cost per gram of IgG.
 * No health claims and no dosing advice: take the serving size from your
 * label or from your doctor.
 */

function pos(name, v) {
  const n = Number(v);
  if (!(n > 0) || !Number.isFinite(n)) {
    throw new RangeError(`${name} must be a positive number, got ${v}`);
  }
  return n;
}

function pct(v) {
  const n = Number(v);
  if (!(n > 0 && n <= 100)) throw new RangeError('iggPercent must be above 0 and at most 100');
  return n;
}

const round = (x, d) => Math.round(x * 10 ** d) / 10 ** d;

/** Whole servings in a jar (a partial last serving is dropped). */
function servingsPerJar(jarGrams, servingGrams) {
  return Math.floor(pos('jarGrams', jarGrams) / pos('servingGrams', servingGrams));
}

/**
 * Expected empty date if you use gramsPerDay every day.
 * `opened` is a Date or 'YYYY-MM-DD' string (default: today, local time).
 * Returns 'YYYY-MM-DD'.
 */
function runoutDate(jarGrams, gramsPerDay, opened) {
  const days = Math.floor(pos('jarGrams', jarGrams) / pos('gramsPerDay', gramsPerDay));
  let y, m, d;
  if (typeof opened === 'string') {
    const p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(opened);
    if (!p) throw new RangeError('opened must look like YYYY-MM-DD');
    [y, m, d] = [Number(p[1]), Number(p[2]), Number(p[3])];
  } else {
    const t = opened instanceof Date ? opened : new Date();
    [y, m, d] = [t.getFullYear(), t.getMonth() + 1, t.getDate()];
  }
  const out = new Date(Date.UTC(y, m - 1, d + days));
  return out.toISOString().slice(0, 10);
}

/** Price of one serving, rounded to cents. */
function costPerServing(price, jarGrams, servingGrams) {
  return round(pos('price', price) * pos('servingGrams', servingGrams) / pos('jarGrams', jarGrams), 2);
}

/** Grams of IgG in one serving from the label's IgG percentage (0-100). */
function iggGrams(servingGrams, iggPercent) {
  return round(pos('servingGrams', servingGrams) * pct(iggPercent) / 100, 3);
}

/** Price per gram of IgG in the whole jar. Handy for comparing two labels. */
function costPerGramIgg(price, jarGrams, iggPercent) {
  return round(pos('price', price) / (pos('jarGrams', jarGrams) * pct(iggPercent) / 100), 2);
}

/** Scoops needed for a serving, rounded to a quarter scoop. */
function scoopsFor(servingGrams, scoopGrams) {
  return Math.round(pos('servingGrams', servingGrams) / pos('scoopGrams', scoopGrams) * 4) / 4;
}

/**
 * Rank products by cost per gram of IgG, cheapest first.
 * products: [{ name, price, jarGrams, iggPercent }]
 */
function compare(products) {
  return products
    .map(p => ({ name: p.name, costPerGramIgg: costPerGramIgg(p.price, p.jarGrams, p.iggPercent) }))
    .sort((a, b) => a.costPerGramIgg - b.costPerGramIgg);
}

module.exports = { servingsPerJar, runoutDate, costPerServing, iggGrams, costPerGramIgg, scoopsFor, compare };
