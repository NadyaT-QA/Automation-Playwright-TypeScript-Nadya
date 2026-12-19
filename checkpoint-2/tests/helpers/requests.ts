import { type Page, test, expect } from '@playwright/test';

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = 'Test request'): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

/**
 * TODO (SCENARIO.md, step 1): submit a valid service request through the New Request wizard.
 * The citizen must already be logged in. When the function returns, the request is saved.
 *
 * Hints:
 * - Open the wizard with the "New Request" link in the header. It has 5 steps; "Next" moves on, the last step has "Submit Request".
 * - Description: at least 30 characters, or the portal refuses to submit.
 * - Category is a Material UI select: click the combobox, then the option (as in session 16).
 * - Step 4 needs the "I agree to the terms and conditions" checkbox.
 * - "Saved" means you SEE it: the success message, then the redirect to /citizen/requests.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  await page.getByRole('link', { name: 'New Request' }).click();

  await page.getByRole('textbox', { name: 'Title' }).fill(title);
  await page
    .getByRole('textbox', { name: 'Description' })
    .fill('The lamp in front of no. 12 has been off for a week.');
  await page.getByRole('combobox').click();
  await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('textbox', { name: 'Street Address' }).fill('12 Main St');
  await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
  const locationDescription = page.getByRole('textbox', {
    name: 'Location Description',
  });
  await locationDescription.fill('In front of the bakery');
  await locationDescription.blur();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(
    page.getByRole('heading', { name: 'Step 3 of 5: Contact Information' }),
  ).toBeVisible({ timeout: 5000 });

  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  const phone = page.getByRole('textbox', { name: 'Phone' });
  await phone.fill('+359888123456');
  await phone.blur();
  await expect(page.getByText('Validating...', { exact: true })).toBeHidden();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(
    page.getByRole('heading', { name: 'Step 4 of 5: Additional Details' }),
  ).toBeVisible({ timeout: 5000 });

  await page
    .getByRole('checkbox', { name: 'I agree to the terms and conditions' })
    .check();
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('button', { name: 'Submit Request' }).click();
  await expect(
    page
      .getByTestId('cs-submit-success')
      .getByText(/Your service request has been submitted successfully!/),
  ).toBeVisible();
  await page.waitForURL('**/citizen/requests');
}
