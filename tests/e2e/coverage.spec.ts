import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('桌面 · 覆盖：初始化样式与作用域 API', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#lab-title')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#lab-title', kind: 'focus' });

  await page.locator('#check-css').click();
  await expect(page.locator('#result-css')).toHaveText(
    'true|true|true|true|0|none|auto|thin',
  );

  await page.locator('#call-api').click();
  await expect(page.locator('#result-api')).toHaveText(
    'scoped|scoped|global|false|scoped|global',
  );
  await page.locator('#result-api').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '02-result', { selector: '#result-api', kind: 'after' });

  expect(errors).toEqual([]);
});
