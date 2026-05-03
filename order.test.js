function isStockAvailable(requested, stock) {
  return requested <= stock;
}

test("CP-005: fails when stock is insufficient", () => {
  const result = isStockAvailable(10, 5);
  expect(result).toBe(false);
});