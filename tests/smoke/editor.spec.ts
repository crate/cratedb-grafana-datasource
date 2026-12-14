import { expect, test } from '@grafana/plugin-e2e';

import { openDataSourceHelp, openSqlEditor, openSuggestions, setEditorSql } from './helpers';

// Real-Monaco behaviours the jsdom unit tests can't reach: live autocomplete
// against the cluster (schemas/tables/OBJECT sub-columns) and the cheat sheet.

test('autocomplete lists the sys monitoring schema tables', { tag: '@critical' }, async ({ panelEditPage, page }) => {
  await panelEditPage.datasource.set('CrateDB');
  await openSqlEditor(page);

  await setEditorSql(page, 'SELECT * FROM sys.');

  // sys stays in autocomplete on purpose — cluster monitoring without an exporter.
  // the suggest widget is virtualized, so assert on early rows that are rendered.
  await expect
    .poll(() => openSuggestions(page), { timeout: 15_000 })
    .toEqual(expect.arrayContaining(['cluster', 'jobs_log', 'nodes']));
});

test('autocomplete offers OBJECT sub-columns as their own keys', async ({ panelEditPage, page }) => {
  await panelEditPage.datasource.set('CrateDB');
  await openSqlEditor(page);

  await setEditorSql(page, 'SELECT * FROM doc.demo_metrics WHERE ta');

  // CrateDB lists tags['sensor_id'] in information_schema.columns; the plugin
  // surfaces it as a completion (and escapes the subscript when used)
  await expect
    .poll(async () => (await openSuggestions(page)).some((i) => i.includes("tags['sensor_id']")), { timeout: 15_000 })
    .toBe(true);
});

test('the cheat sheet loads the recommended template into the editor', async ({ panelEditPage, page }) => {
  await panelEditPage.datasource.set('CrateDB');
  await openSqlEditor(page);
  await setEditorSql(page, 'SELECT 1');

  await openDataSourceHelp(page);
  await expect(page.getByRole('heading', { name: /CrateDB time series queries/ })).toBeVisible();
  await page.getByRole('button', { name: /recommended template/i }).click();

  // onClickExample replaces the query with the aggregation template
  await expect(page.getByText('$__timeGroupAlias').first()).toBeVisible({ timeout: 10_000 });
});
