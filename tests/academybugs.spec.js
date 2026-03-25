const { test, expect } = require('@playwright/test');

test.describe('AcademyBugs Tests', () => {

test('Переход на страницу товара', async ({ page }) => {
  await page.goto('https://academybugs.com/find-bugs/');
  await page.getByRole('link', { name: 'DNK Yellow Shoes' }).click();
  await expect(page.locator('h1')).toHaveText('DNK Yellow Shoes');
});

test('Добавление товара в корзину', async ({ page }) => {
  await page.goto('https://academybugs.com/store/blue-tshirt/');
  await page.getByRole('button', { name: 'ADD TO CART' }).click();
  await expect(page).toHaveURL(/.*my-cart/);
});

test('Поиск товара', async ({ page }) => {
  await page.goto('https://academybugs.com/');
  await page.locator('#search').fill('shirt');
  await page.locator('#search-button').click();
});

test('Удаление товара из корзины', async ({ page }) => {
  await page.goto('https://academybugs.com/store/blue-tshirt/');
  await page.getByRole('button', { name: 'ADD TO CART' }).click();
  await page.goto('https://academybugs.com/my-cart/');
});
});