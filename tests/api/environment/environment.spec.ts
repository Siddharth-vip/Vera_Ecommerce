
import { test, expect } from '../../../fixtures/api.fixture';

test('ENV-002 - Verify E-Commerce API status using reusable ApiClient', async ({ api }) => {

  // Send GET request using reusable API client
  const response = await api.get('/api');

  // Validate HTTP status
  expect(response.status()).toBe(200);

  // Read response body
  const responseBody = await response.json();

  // Validate response fields
  expect(responseBody.success).toBe(true);
  expect(responseBody.message).toBe('Ecommerce API is healthy');
  expect(responseBody.status).toBe('OK');

  console.log('API Response:', responseBody);

});
