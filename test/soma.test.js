const test = require('node:test'); const assert = require('node:assert');
const { soma } = require('../server');
test('soma', () => { assert.strictEqual(soma(1, 2), 3); });
