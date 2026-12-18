'use strict';

module.exports = {
  testMatch: ['<rootDir>/test/**/*.test.js'],
  collectCoverageFrom: ['lib/**/*.js'],
  coverageThreshold: {
    global: {
      statements: 100,
      lines: 100,
    },
  },
};
