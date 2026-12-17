
const { test, expect } = require('@playwright/test');

const expectedProducts = [
    'Apple Juice (1000ml)',
    'Apple Pomace',
    'Pineapple Juice (1000ml)',
];

test.beforeEach(async ({ page }) => {
    await page.goto('/#/');

    await page.getByRole('button', {
        name: 'Close Welcome Banner'
    }).click();

    await page.getByRole('button', {
        name: 'dismiss cookie message'
    }).click();
});

async function search(page, query) {
    await page.getByRole('button', { name: 'Open search' }).click();
    await page.getByRole('textbox').fill(query);
    await page.getByRole('textbox').press('Enter');
}

test('SEARCH-01: Поиск существующих товаров', async ({ page }) => {
    await search(page, 'Apple');

    await expect(
        page.getByText('Search Results - Apple', { exact: true })
    ).toBeVisible();

    for (const product of expectedProducts) {
        await expect(
            page.getByText(product, { exact: true })
        ).toBeVisible();
    }

    await expect(
        page.getByText('1 – 3 of 3', { exact: true })
    ).toBeVisible();
});

test('SEARCH-02: Поиск без совпадений', async ({ page }) => {
    await search(page, 'zzzzpr7nomatch');

    await expect(
        page.getByText('Search Results - zzzzpr7nomatch', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('No results found', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText("Try adjusting your search to find what you're looking for.")
    ).toBeVisible();

    await expect(
        page.getByText('0 of 0', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'Add to Basket' })
    ).toHaveCount(0);
});

test('SEARCH-03: Поиск с изменённым регистром', async ({ page }) => {
    await search(page, 'aPpLe');

    await expect(
        page.getByText('Search Results - aPpLe', { exact: true })
    ).toBeVisible();

    for (const product of expectedProducts) {
        await expect(
            page.getByText(product, { exact: true })
        ).toBeVisible();
    }

    await expect(
        page.getByText('1 – 3 of 3', { exact: true })
    ).toBeVisible();
});

