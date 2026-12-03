const { test, expect } = require('@playwright/test');

test('regattas page partitions confirmed, unconfirmed, and past seasons', async ({ page }) => {
  await page.goto('/regattas/');
  await expect(page.getByRole('heading', { name: 'Upcoming & Current', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Awaiting Confirmation', exact: true })).toBeVisible();
  const past = page.getByRole('heading', { name: 'Past Regattas', exact: true }).locator('..');
  await expect(past).toContainText('2026');

  const current = page.getByRole('heading', { name: 'Upcoming & Current', exact: true }).locator('..');
  await expect(current.getByRole('heading', { name: 'CRDC Frostbite Series', exact: true })).toBeVisible();
  await expect(current).toContainText('Verified 2026-12-02');
  await expect(current.locator('li')).toHaveCount(1);

  const awaiting = page.getByRole('heading', { name: 'Awaiting Confirmation', exact: true }).locator('..');
  for (const name of [
    'V15 Nationals / Pacific Coast Championship',
    'Lake Norman V15 Racing',
    'Fleet 53 Championship Series',
    'Fleet 67 Thursday Evening Series',
    'Vanguard 15 Spring Regatta',
    'Thursday Night Series',
    'Tuesday Night Team Racing',
    'OL Shultz Dinghy Regatta',
    'McDougall Dinghy Regatta',
  ]) {
    await expect(awaiting.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(awaiting).toContainText('Pending verification');
  await expect(awaiting).toContainText('Exact dates TBA on the club calendar');

  const year2026 = page.locator('p', { hasText: /^2026$/ });
  await expect(year2026).toBeVisible();
  for (const name of ['High Sierra Regatta', 'New Years Day Regatta', 'Winter Series', 'Fleet 67 Fall Frostbiting', 'ACSC Wednesday Team Racing']) {
    await expect(past.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(past.getByRole('heading', { name: 'Fleet 53 Championship Series', exact: true })).toHaveCount(0);
  await expect(past).toContainText('July 11–12, 2026');
  await expect(past).toContainText('October 3–November 14, 2026');
});
