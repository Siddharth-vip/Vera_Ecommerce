
import { test, expect } from '../../../fixtures/api.fixture';

test('BRAND-001 - Get all brands', async ({ api }) => {

  // Send GET request to fetch all brands
  const response = await api.get('/api/brands/all');

  // Validate HTTP status
  expect(response.status()).toBe(200);

  // Read response body
  const responseBody = await response.json();

  console.log('Brand List Status:', response.status());
  console.log('Total Brands:', responseBody.count);
  console.log('Brands Returned:', responseBody.brands.length);

  // Validate response structure
  expect(responseBody.count).toBeTruthy();
  expect(Array.isArray(responseBody.brands)).toBe(true);
  expect(responseBody.brands.length).toBe(responseBody.count);

  // Validate first brand details
  const firstBrand = responseBody.brands[0];

  expect(firstBrand._id).toBeTruthy();
  expect(firstBrand.name).toBeTruthy();
  expect(firstBrand.status).toBeTruthy();

  console.log('First Brand:', firstBrand.name);
  console.log('First Brand Status:', firstBrand.status);

  console.log('BRAND-001 Completed Successfully');
});
