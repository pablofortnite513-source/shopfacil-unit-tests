function calculateTotal(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const afterDiscount = subtotal * (1 - 0.20);
  const total = afterDiscount * (1 + 0.19);
  return parseFloat(total.toFixed(2));
}

test("CP-001: applies discount and tax correctly", () => {
  const items = [
    { price: 100, qty: 2 },
    { price: 50, qty: 1 },
  ];
  const result = calculateTotal(items);
  expect(result).toBe(238.00);
});