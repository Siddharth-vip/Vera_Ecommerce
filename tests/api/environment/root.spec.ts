
import { test, expect } from '@playwright/test';

test('ENV-001 - Verify E-Commerce API root endpoint', async ({ request }) => {

  const response = await request.get('/');

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.success).toBe(true);
  expect(responseBody.message).toBe(
    'Ecommerce Backend API is running successfully'
  );
  expect(responseBody.method).toBe('GET');

  console.log('Root API Response:', responseBody);

});
    