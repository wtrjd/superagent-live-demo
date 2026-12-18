/** Tiny utility module used by the SuperAgent live demo. */
export function normalize(value) {
  // Normalize both +0 and -0 to +0.
  if (value === 0) return 0
  return value
}

export function divide(a, b) {
  if (b === 0) throw new RangeError('division by zero')
  return a / b
}
