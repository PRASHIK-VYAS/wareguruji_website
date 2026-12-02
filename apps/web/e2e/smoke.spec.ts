import { test, expect } from '@playwright/test';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

test('home renders mission headline', async ({ page }) => {
  await page.goto('/mr');
  await expect(page.getByRole('banner').or(page.locator('header')).first()).toBeVisible();
  await expect(page.getByText(/मिशन|wareguruji/i).first()).toBeVisible();
});

test('join → otp → admin approve path via API', async ({ request }) => {
  const otp = await request.post(`${API}/auth/otp/request`, {
    data: { mobile: '9888888888', purpose: 'LOGIN' },
  });
  expect(otp.ok()).toBeTruthy();

  const verify = await request.post(`${API}/auth/otp/verify`, {
    data: { mobile: '9888888888', code: '123456', purpose: 'LOGIN' },
  });
  expect(verify.ok()).toBeTruthy();

  const journey = await request.get(`${API}/me/journey`);
  expect(journey.ok()).toBeTruthy();

  const adminOtp = await request.post(`${API}/auth/otp/verify`, {
    data: { mobile: '9999999999', code: '123456', purpose: 'LOGIN' },
  });
  expect(adminOtp.ok()).toBeTruthy();
  const stats = await request.get(`${API}/admin/stats`);
  expect(stats.ok()).toBeTruthy();
});
