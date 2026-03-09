import { expect, test } from '@playwright/test';
import { env } from '../utils/env';

test.describe('Post-deployment smoke checks', () => {
  test('health endpoint returns success', async ({ request }) => {
    const response = await request.get(env.healthcheckPath);
    expect(response.ok(), `Healthcheck failed for ${env.healthcheckPath}`).toBeTruthy();
  });

  for (const path of env.criticalPaths) {
    test(`critical route is reachable: ${path}`, async ({ page }) => {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response, `No response while loading ${path}`).toBeTruthy();
      expect(response?.status(), `${path} returned unexpected status`).toBeLessThan(400);
      await expect(page).toHaveTitle(new RegExp(env.expectedTitleRegex));
    });
  }
});
