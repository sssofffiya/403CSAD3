'use strict';

const { add } = require('../lib/math');

test('BasicAddition', () => {
  expect(add(2, 3)).toBe(5);
});
