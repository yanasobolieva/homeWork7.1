import { test, expect } from '@playwright/test';

test('guest can add an Audi TT to Garage', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /guest log in/i }).click();

  await expect(page).toHaveURL(/panel\/garage/);
  await page.getByRole('button', { name: 'Add car' }).click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('combobox', { name: 'Brand' }).selectOption({ label: 'Audi' });
  await dialog.getByRole('combobox', { name: 'Model' }).selectOption({ label: 'TT' });
  await dialog.getByRole('spinbutton', { name: 'Mileage' }).fill('12000');
  await dialog.getByRole('button', { name: 'Add', exact: true }).click();

  await expect(page).toHaveURL(/panel\/garage/);
  await expect(page.getByText('Audi TT', { exact: true })).toBeVisible();
});
