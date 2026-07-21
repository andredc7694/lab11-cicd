const suma = require('./suma');

test('suma 2 + 3 es igual a 5', () => {
  expect(suma(2, 3)).toBe(99);
});

test('suma -1 + 1 es igual a 0', () => {
  expect(suma(-1, 1)).toBe(0);
});