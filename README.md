# JavaScript Exercises

[![JavaScript tests](https://github.com/RapssSukyy/ujian-java-script/actions/workflows/javascript-tests.yml/badge.svg)](https://github.com/RapssSukyy/ujian-java-script/actions/workflows/javascript-tests.yml)

A small coursework repository containing two browser-based JavaScript exercises. These files demonstrate form input, numeric operations, date arithmetic, and DOM updates.

## Live demos

[Calculator](https://rapsssukyy.github.io/RapssSukyy/demo/calculator.html) · [Date difference](https://rapsssukyy.github.io/RapssSukyy/demo/date-difference.html)

The hosted portfolio versions adapt the original coursework with a responsive interface and additional input validation. The original exercise files in this repository are unchanged.

## Exercises

| Exercise | What it does |
| --- | --- |
| [Calculator](kalkulator.html) | Multiplies and divides two numbers; handles division by zero |
| [Date Difference](tanggal.html) | Calculates the absolute day difference between two pairs of dates |

## Tech stack

HTML · JavaScript

## Run locally

```bash
git clone https://github.com/RapssSukyy/ujian-java-script.git
cd ujian-java-script
```

Open `kalkulator.html` or `tanggal.html` in a modern browser. No package installation is needed.

## Project structure

```text
kalkulator.html
kalkulator.js
tanggal.html
tanggal.js
tests/exercises.test.mjs
```

## Automated tests

With Node.js 22 or later, run:

```bash
node --check kalkulator.js
node --check tanggal.js
node --test tests/exercises.test.mjs
```

GitHub Actions runs the same syntax checks and five DOM-stub tests on pushes to `main` and pull requests. The tests cover multiplication, division, division by zero, reversed dates, leap days, and identical dates. They exercise the scripts in Node.js using simulated DOM elements, not a real-browser end-to-end test.

These are learning exercises with limited input validation, not a production calculator or date utility.
