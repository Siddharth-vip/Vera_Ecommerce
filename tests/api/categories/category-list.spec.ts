
import { test, expect } from '../../../fixtures/api.fixture';

test('CAT-001 - Get all categories', async ({ api }) => {

  const response = await api.get('/api/categories/all');

  console.log('Category List Status:', response.status());

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  console.log('Response Success:', responseBody.success);
  console.log('Total Categories:', responseBody.count);
  console.log('Categories Returned:', responseBody.categories.length);

  expect(responseBody.success).toBe(true);
  expect(responseBody.count).toBeGreaterThan(0);

  expect(Array.isArray(responseBody.categories)).toBe(true);
  expect(responseBody.count).toBe(responseBody.categories.length);

  const firstCategory = responseBody.categories[0];

  expect(firstCategory).toHaveProperty('_id');
  expect(firstCategory).toHaveProperty('name');
  expect(firstCategory).toHaveProperty('status');

  console.log('First Category:', firstCategory.name);
  console.log('Category List Test Completed');

});
