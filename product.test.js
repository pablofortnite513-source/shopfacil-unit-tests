function searchProducts(products, query) {
  return products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
}

test("CP-003: product search returns correct results", () => {
  const products = [
    { name: "Laptop" },
    { name: "Mouse" },
    { name: "Keyboard" },
  ];

  const result = searchProducts(products, "lap");
  expect(result.length).toBe(1);
});