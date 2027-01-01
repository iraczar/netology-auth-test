const { test, expect } = require("@playwright/test");
const { email, password } = require("../user");

const loginPageUrl = "https://netology.ru/?modal=sign_in";
const invalidUser = {
  email: "wrong.user@example.com",
  password: "wrong-password-123",
};

async function login(page, userEmail, userPassword) {
  await page.goto(loginPageUrl);
  await page.getByText("Войти по почте").click();
  await page.locator('input[name="email"]').fill(userEmail);
  await page.locator('input[name="password"]').fill(userPassword);
  await page.getByTestId("login-submit-btn").click();
}

test("Успешная авторизация", async ({ page }) => {
  await login(page, email, password);

  await expect(page).toHaveURL(/netology\.ru\/profile/, { timeout: 30000 });
  await expect(
    page.getByRole("heading", { level: 2, name: /Мо[ёе] обучение/ }).first(),
  ).toBeVisible({ timeout: 30000 });
});

test("Неуспешная авторизация", async ({ page }) => {
  await login(page, invalidUser.email, invalidUser.password);

  await expect(page.getByTestId("login-error-hint")).toContainText(
    "Вы ввели неправильно логин или пароль",
  );
});
