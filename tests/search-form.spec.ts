import { expect, test } from '@playwright/test';

test.describe('Hotel Search Form E2E Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.route('**/city', async route => {
      await route.fulfill({
        json: { data: [{ id: 1, name: 'تهران' }, { id: 2, name: 'کیش' }, { id: 3, name: 'مشهد' }] }
      });
    });
    
    await page.goto('/');
  });

  test('should show validation error if city is not selected', async ({ page }) => {
    await page.getByRole('button', { name: /search/i }).click();
    await expect(page.getByText('Please select a destination first ✈️')).toBeVisible();
  });

  test('should successfully search with city, guests, and default dates', async ({ page }) => {
    await page.getByRole('combobox').selectOption({ label: 'کیش' }); 
    
    const guestInput = page.getByPlaceholder('Total Guests');
    await guestInput.fill('');
    await guestInput.fill('3'); 

    await page.getByRole('button', { name: /search/i }).click();

    await page.waitForURL('**/hotels**'); 
    
    // بررسی دقیق پارامترهای URL
    await expect(page).toHaveURL(/.*cityId=2/);
    await expect(page).toHaveURL(/.*adults=3/);
    await expect(page).toHaveURL(/.*checkIn=\d{4}-\d{2}-\d{2}/);
    await expect(page).toHaveURL(/.*checkOut=\d{4}-\d{2}-\d{2}/);
  });
});
