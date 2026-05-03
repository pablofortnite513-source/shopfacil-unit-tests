function applyCoupon(code) {
  return code === "DESCUENTO20";
}

test("CP-004: valid coupon is accepted", () => {
  const result = applyCoupon("DESCUENTO20");
  expect(result).toBe(true);
});