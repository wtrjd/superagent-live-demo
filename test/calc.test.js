import test from 'node:test'
import assert from 'node:assert/strict'
import { divide, normalize } from '../src/calc.js'

test('normalize converts -0 to +0', () => {
  assert.ok(Object.is(normalize(-0), 0))
})

test('normalize keeps positive zero as +0', () => {
  assert.ok(Object.is(normalize(0), 0))
})

test('normalize leaves other values unchanged', () => {
  assert.equal(normalize(42), 42)
  assert.equal(normalize(-3.5), -3.5)
})

test('divide returns quotient', () => {
  assert.equal(divide(10, 2), 5)
})

test('divide rejects zero divisor', () => {
  assert.throws(() => divide(1, 0), RangeError)
})
