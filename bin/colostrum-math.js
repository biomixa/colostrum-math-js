#!/usr/bin/env node
'use strict';
const m = require('..');
const a = process.argv.slice(2);
const get = k => { const i = a.indexOf('--' + k); return i >= 0 ? a[i + 1] : undefined; };
if (a.includes('-h') || a.includes('--help') || !get('jar') || !get('serving')) {
  console.log('usage: colostrum-math --jar 120 --serving 2 [--price 79.99] [--igg 25] [--per-day 2] [--opened 2026-12-01] [--scoop 1]');
  process.exit(a.includes('-h') || a.includes('--help') ? 0 : 1);
}
try {
  const jar = get('jar'), serving = get('serving');
  console.log('servings per jar:   ' + m.servingsPerJar(jar, serving));
  console.log('runs out on:        ' + m.runoutDate(jar, get('per-day') || serving, get('opened')));
  if (get('price')) console.log('cost per serving:   $' + m.costPerServing(get('price'), jar, serving).toFixed(2));
  if (get('igg')) console.log('IgG per serving:    ' + m.iggGrams(serving, get('igg')) + ' g');
  if (get('price') && get('igg')) console.log('cost per g of IgG:  $' + m.costPerGramIgg(get('price'), jar, get('igg')).toFixed(2));
  if (get('scoop')) console.log('scoops per serving: ' + m.scoopsFor(serving, get('scoop')));
} catch (e) { console.error(e.message); process.exit(2); }
