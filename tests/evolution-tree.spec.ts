import { test, expect } from '@playwright/test';

test.describe('Evolution Tree', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Evolution Tree' }).click();
    await page.waitForSelector('[data-testid="digimon-node"]', { timeout: 10_000 });
  });

  test('renders Digimon nodes in the evolution tree', async ({ page }) => {
    const nodes = page.getByTestId('digimon-node');
    await expect(nodes).not.toHaveCount(0);
  });

  test('displays the root Digimon name above the tree', async ({ page }) => {
    const rootName = page.locator('h2').filter({ hasText: /Agumon/i });
    await expect(rootName).toBeVisible();
  });

  test('renders Digimon images inside each node', async ({ page }) => {
    const nodeImages = page.getByTestId('digimon-node').locator('img');
    const count = await nodeImages.count();
    expect(count).toBeGreaterThan(0);
  });

  test('updates the tree when searching for a different Digimon', async ({ page }) => {
    await page.getByPlaceholder('Search Digimon...').fill('Gabumon');

    const suggestions = page.getByTestId('search-suggestions');
    await expect(suggestions).toBeVisible();
    await suggestions.getByText('Gabumon', { exact: true }).first().click();

    await page.waitForSelector('[data-testid="digimon-node"]', { timeout: 10_000 });
    const rootName = page.locator('h2').filter({ hasText: /Gabumon/i });
    await expect(rootName).toBeVisible();
  });

  test('shows collapse/expand buttons on nodes that have evolutions', async ({ page }) => {
    const collapseButtons = page.getByRole('button', { name: 'Collapse evolutions' });
    const count = await collapseButtons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('collapses a subtree when clicking the collapse button', async ({ page }) => {
    const initialNodes = await page.getByTestId('digimon-node').count();

    await page.getByRole('button', { name: 'Collapse evolutions' }).first().click();

    const collapsedNodes = await page.getByTestId('digimon-node').count();
    expect(collapsedNodes).toBeLessThan(initialNodes);
  });

  test('expands a collapsed subtree when clicking the expand button', async ({ page }) => {
    await page.getByRole('button', { name: 'Collapse evolutions' }).first().click();

    const collapsedCount = await page.getByTestId('digimon-node').count();

    await page.getByRole('button', { name: 'Expand evolutions' }).first().click();

    const expandedCount = await page.getByTestId('digimon-node').count();
    expect(expandedCount).toBeGreaterThan(collapsedCount);
  });
});

test('links evolutions listed under an alternate name', async ({ page }) => {
  // evo_lines.json lists Lalamon's evolutions under "Raramon"
  await page.goto('/');
  await page.getByRole('button', { name: 'Evolution Tree' }).click();
  await page.getByPlaceholder('Search Digimon...').fill('Lalamon');
  await page.getByTestId('search-suggestions').getByText('Lalamon', { exact: true }).click();

  const nodes = page.getByTestId('digimon-node');
  await expect(nodes.filter({ hasText: 'Sunflowmon' })).toHaveCount(1);
  await expect(nodes.filter({ hasText: 'Red Vegiemon' })).toHaveCount(1);
});

test('keeps the horizontal scrollbar on screen without scrolling the page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Evolution Tree' }).click();
  await page.getByTestId('digimon-node').first().waitFor();

  const tree = page.locator('.dw-tree-scroll');
  const { bottom, overflowsX, viewport, pageHeight } = await tree.evaluate(el => ({
    bottom: el.getBoundingClientRect().bottom,
    overflowsX: el.scrollWidth > el.clientWidth,
    viewport: window.innerHeight,
    pageHeight: document.documentElement.scrollHeight,
  }));
  expect(overflowsX).toBe(true);
  expect(bottom).toBeLessThanOrEqual(viewport);
  expect(pageHeight).toBeLessThanOrEqual(viewport);
});
