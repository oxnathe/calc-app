function assertNumbers(a, b) {
  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error("Both arguments must be valid numbers.");
  }
}

module.exports = {
  add(a, b) {
    assertNumbers(a, b);
    return a + b;
  },
  sub(a, b) {
    assertNumbers(a, b);
    return a - b;
  },
  mul(a, b) {
    assertNumbers(a, b);
    return a * b;
  },
  div(a, b) {
    assertNumbers(a, b);
    if (b === 0) throw new Error("Cannot divide by zero.");
    return a / b;
  },
  pow(a, b) {
    assertNumbers(a, b);
    return Math.pow(a, b);
  }
};
