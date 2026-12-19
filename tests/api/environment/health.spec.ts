
import { test, expect } from '@playwright/test';

test('ENV-003 - Verify API health and database connection', async ({ request }) => {

  const response = await request.get('/api/health');

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.success).toBe(true);
  expect(responseBody.message).toBe(
    'Ecommerce Backend API is healthy'
  );
  expect(responseBody.db).toBe('connected');
  expect(responseBody.method).toBe('GET');
  expect(responseBody.timestamp).toBeTruthy();

  console.log('Health API Response:', responseBody);

});
