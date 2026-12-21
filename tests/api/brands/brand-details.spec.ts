
import { test, expect } from '../../../fixtures/api.fixture';

test('BRAND-002 - Get brand details', async ({ api }) => {

  const brandId = '6b226ba7eca679fb93fe7d84';

  // Send GET request
  const response = await api.get(`/api/brands/${brandId}`);

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  // Validate brand information
  expect(responseBody._id).toBe(brandId);
  expect(responseBody.name).toBe('PUMA');
  expect(responseBody.slug).toBe('puma');
  expect(responseBody.status).toBe('active');
  expect(responseBody.description).toBeTruthy();

  console.log('Brand Details Status:', response.status());
  console.log('Brand Name:', responseBody.name);
  console.log('Brand Slug:', responseBody.slug);
  console.log('Brand Status:', responseBody.status);
  console.log('Brand Description:', responseBody.description);

  console.log('BRAND-002 Completed Successfully');
});
