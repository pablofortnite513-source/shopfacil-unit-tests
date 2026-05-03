function login(email, password) {
  return email === "test@shop.com" && password === "123456";
}

test("CP-002: login with valid credentials", () => {
  const result = login("test@shop.com", "123456");
  expect(result).toBe(true);
});