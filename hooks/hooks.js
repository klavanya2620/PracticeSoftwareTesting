import {test, expect} from '@playwright/test';

let consoleErrors = [];

test.beforeEach(async ({ page }) => {
  consoleErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => consoleErrors.push(err.message)); // uncaught exceptions


});

test.afterEach(async () => {
  console.log('Console errors:', consoleErrors);
  expect(consoleErrors, `Console errors:\n${consoleErrors.join('\n')}`).toEqual([]);
}); 

test.afterAll(async () => {
  await context.close();   // you created it, so you close it (this closes the page too)
});