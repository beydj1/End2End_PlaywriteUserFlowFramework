import { expect, test } from '@playwright/test';
import { env, hasLoginFlowConfig } from '../utils/env';

test.describe('Authenticated user flow (optional)', () => {
  test.skip(!hasLoginFlowConfig(), 'Set LOGIN_USERNAME and LOGIN_PASSWORD to enable auth flow checks');

  test('user can login and reach post-login landing element', async ({ page }) => {
    await page.goto(env.loginPath, { waitUntil: 'domcontentloaded' });

    await page.fill(env.loginUsernameSelector, env.loginUsername);
    await page.fill(env.loginPasswordSelector, env.loginPassword);

    await Promise.all([
      page.waitForLoadState('networkidle'),
      page.click(env.loginSubmitSelector)
    ]);

    await expect(page.locator(env.postLoginAssertSelector)).toBeVisible();
  });
});
