import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, type Page } from '@playwright/test';

export async function openPlanningFixture(page: Page, file: string, minTasks = 1): Promise<void> {
  const openButton = page.locator('button.ribbon-btn').filter({ hasText: /^(Open|Openen|Abrir)$/ });
  await expect(openButton).toHaveCount(1);
  const chooser = page.waitForEvent('filechooser');
  await openButton.click();
  await (await chooser).setFiles({
    name: file,
    mimeType: 'application/octet-stream',
    buffer: readFileSync(join('tests', 'fixtures', 'planningen', file)),
  });
  await expect.poll(() => page.evaluate(() => window.__OPS__!.store.getState().tasks.length)).toBeGreaterThanOrEqual(minTasks);
}
