import { test, expect } from '@playwright/test';
import { loginAs } from '../helpers/auth';
import { submitRequest, uniqueTitle } from '../helpers/requests';

test('citizen submits a broken street light request', async ({ page }) => {
  const createdTitle = uniqueTitle('Broken street light');
  await loginAs(page, 'Citizen');
  await submitRequest(page, createdTitle);
});

test('the new request shows up in My Requests as Submitted', async ({ page }) => {
  await loginAs(page, 'Citizen');
  await page.goto('/citizen/requests');

  const createdTitle = uniqueTitle('Broken street light');
  await submitRequest(page, createdTitle);

  await page.getByPlaceholder('Search requests').fill(createdTitle);
  const row = page.getByRole('row').filter({ hasText: createdTitle }).first();
  await expect(row).toContainText('Submitted');
});
