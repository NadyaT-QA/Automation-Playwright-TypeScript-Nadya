# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**
`getByRole('button', { name: 'Login' })` found several buttons, including the main Login button and buttons for prefilling the form.

**Root cause (why it failed):**
The locator was too generic — the accessible name of the prefill buttons also contained the word `login`. Furthermore, `isVisible()` checks the state immediately instead of waiting for the header to load after a successful login.

**Fix (what I changed and why this is the right fix):**
I added `exact: true` so that only the main Login button is selected. I replaced the single-point check with `await expect(page.getByRole('banner')).toBeVisible()`, which waits for the header to appear.

## Broken test 2 · `tests/broken/my-requests.spec.ts`

1.Test citizen submits a broken street light request
**What I saw (the error):**
Firefox timed out looking for the Email field after clicking Next on the location step. The wizard was still on Step 2.

**Root cause (why it failed):**
This test duplicated the wizard flow instead of using `submitRequest`, so it missed the blur and step-transition synchronization used by the shared helper. The click did not advance the wizard before the test searched for a field on the next step.

**Fix (what I changed and why this is the right fix):**
I replaced the duplicated steps with `submitRequest`. Keeping the flow in one helper ensures this test uses the same input handling and verifies the wizard advances before proceeding.

2.Test the new request shows up in My Requests as Submitted
**What I saw (the error):**
The “Submitted” test failed because `createdTitle` was `undefined`.

**Root cause (why it failed):**
The second test depended on `createdTitle` being set by the first test, but Playwright tests must be independent and may run separately or in a different order.

**Fix (what I changed and why this is the right fix):**
I made the “Submitted” test create its own unique title and submit its own request before searching for it. This removes the test-order dependency and lets the test run independently.