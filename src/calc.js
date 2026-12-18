/** Tiny utility module used by the SuperAgent live demo. */
export function normalize(value) {
  // Bug (hidden, not covered by tests): -0 should normalize to +0.
  if (value === 0) return value
  return value
}

export function divide(a, b) {
  if (b === 0) throw new RangeError('division by zero')
  return a / b
}
