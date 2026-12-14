import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Execute the existing scripts against a small DOM stub; this is not a browser E2E test.
function runExercise(file, values, operation) {
    const elements = Object.fromEntries(
        Object.entries(values).map(([id, value]) => [id, { value }])
    );
    elements.result = { textContent: '' };
    const source = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
    const sandbox = {
        document: {
            getElementById(id) {
                assert.ok(id in elements, 'Unexpected element ID: ' + id);
                return elements[id];
            },
        },
        event: { target: { innerText: operation } },
    };
    vm.runInNewContext(source + '\ncalculate();', sandbox, { timeout: 500 });
    return elements.result.textContent;
}

test('calculator multiplies two decimal numbers', () => {
    const output = runExercise('kalkulator.js', { number1: '2.5', number2: '4' }, 'multiply');
    assert.equal(output, 'Hasil: 10');
});

test('calculator divides two numbers', () => {
    const output = runExercise('kalkulator.js', { number1: '12', number2: '3' }, 'divide');
    assert.equal(output, 'hasil: 4');
});

test('calculator reports division by zero', () => {
    const output = runExercise('kalkulator.js', { number1: '12', number2: '0' }, 'divide');
    assert.equal(output, 'error: tidak bisa dibagi dengan nol');
});

test('date exercise handles reverse order and a leap day', () => {
    const output = runExercise('tanggal.js', {
        date1: '2024-03-01', date2: '2024-02-28',
        date3: '2026-12-01', date4: '2026-12-06',
    });
    assert.match(output, /tanggal pertama dan kedua adalah 2 hari/);
    assert.match(output, /tanggal ketiga dan keempat adalah 5 hari/);
});

test('date exercise returns zero for identical dates', () => {
    const output = runExercise('tanggal.js', {
        date1: '2026-12-14', date2: '2026-12-14',
        date3: '2026-01-01', date4: '2026-01-01',
    });
    assert.match(output, /tanggal pertama dan kedua adalah 0 hari/);
    assert.match(output, /tanggal ketiga dan keempat adalah 0 hari/);
});
