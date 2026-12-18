'use strict';

const { helloText } = require('../lib/hello');

test('helloText() returns Hello World', () => {
  expect(helloText()).toBe('Hello World');
});
