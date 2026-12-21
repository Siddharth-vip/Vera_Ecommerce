
import { test, expect } from '../../../fixtures/api.fixture';

test('PROD-001 - Get all products', async ({ api }) => {
  const response = await api.get('/api/products');

  console.log('Product List Status:', response.status());

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  console.log('Response Success:', responseBody.success);
  console.log('Total Products:', responseBody.count);
  console.log('Products Returned:', responseBody.products?.length);

  expect(responseBody).toHaveProperty('count');
  expect(responseBody).toHaveProperty('products');

  expect(Array.isArray(responseBody.products)).toBe(true);
  expect(responseBody.count).toBeGreaterThan(0);
  expect(responseBody.products.length).toBe(responseBody.count);

  const firstProduct = responseBody.products[0];

  expect(firstProduct).toHaveProperty('_id');
  expect(firstProduct).toHaveProperty('name');
  expect(firstProduct).toHaveProperty('price');
  expect(firstProduct).toHaveProperty('stock');
  expect(firstProduct).toHaveProperty('category');
  expect(firstProduct).toHaveProperty('brand');

  console.log('First Product:', firstProduct.name);
  console.log('Product List Test Completed');
});
