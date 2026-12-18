import test from 'node:test'
import assert from 'node:assert/strict'
import { divide } from '../src/calc.js'

test('divide returns quotient', () => {
  assert.equal(divide(10, 2), 5)
})

test('divide rejects zero divisor', () => {
  assert.throws(() => divide(1, 0), RangeError)
})
