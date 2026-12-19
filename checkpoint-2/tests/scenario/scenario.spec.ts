import { test, expect } from '@playwright/test';

import { credentialsOf, loginAs } from '../helpers/auth';
import { submitRequest, uniqueTitle } from '../helpers/requests';

// SCENARIO.md, step 2: write these tests. Replace each test.fixme with test and fill in the body.
// You may split them into several files (one per feature) and rename them; keep them in tests/scenario/.

test.describe('Login', () => {
 // test.fixme('shows an error for a wrong password and stays on the login page', async () => {});
test('shows an error for a wrong password and stays on the login page',
  async ({ page }) => {
    const { email } = credentialsOf('Citizen');

    await page.goto('/login');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill('wrong-password');
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await expect(
      page.getByText('Invalid email or password'),
    ).toBeVisible();
    await expect(page).toHaveURL('/login');
  },
);
});



test.describe('New request wizard', () => {
  //test.fixme('keeps the citizen on step 1 when the title is too short', async () => {});
test('keeps the citizen on step 1 when the title is too short',
  async ({ page }) => {
    await loginAs(page, 'Citizen');
    await page.getByRole('link', { name: 'New Request' }).click();

    await page.getByRole('textbox', { name: 'Title' }).fill('abcd');
    await page.getByRole('button', { name: 'Next' }).click();

    await expect(
      page.getByTestId('cs-new-request-error-title'),
    ).toHaveText('Title must be at least 5 characters');
    await expect(
      page.getByTestId('cs-new-request-step-1'),
    ).toBeVisible();
  },
);
});

test.describe('My Requests', () => {
  //test.fixme('shows a newly submitted request as Submitted', async () => {});
test('shows a newly submitted request as Submitted',
  async ({ page }) => {
    await loginAs(page, 'Citizen');

    const title = uniqueTitle('My request');
    await submitRequest(page, title);

    await page.getByPlaceholder('Search requests').fill(title);

    const matchingRows = page
      .getByRole('row')
      .filter({ hasText: title });

    await expect(matchingRows).toHaveCount(1);
    await expect(matchingRows).toContainText('Submitted');
  },
);
  //test.fixme('opens the details of a request from the list', async () => {});
test('opens the details of a request from the list',
  async ({ page }) => {
    await loginAs(page, 'Citizen');

    const title = uniqueTitle('Details request');
    await submitRequest(page, title);

    await page.getByPlaceholder('Search requests').fill(title);

    const row = page
      .getByRole('row')
      .filter({ hasText: title });

    await expect(row).toHaveCount(1);
    await row.getByRole('button', { name: 'View Details' }).click();

    await expect(page.getByText(title, { exact: true })).toBeVisible();
  },
);
});
