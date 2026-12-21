
import { test, expect } from '../../../fixtures/api.fixture';

test('PROD-003 - Get product details', async ({ api }) => {
  const productId = '6b2649773ff3e28ece352020';

  const response = await api.get(`/api/products/${productId}`);

  console.log('Product Details Status:', response.status());

  expect(response.status()).toBe(200);

  const product = await response.json();

  console.log('Product Name:', product.name);
  console.log('Product SKU:', product.sku);
  console.log('Product Price:', product.price);
  console.log('Product Stock:', product.stock);

  expect(product).toHaveProperty('_id', productId);
  expect(product).toHaveProperty('name', 'Women Cargo pants');
  expect(product).toHaveProperty('sku', 'VM-WOM-008');

  expect(typeof product.price).toBe('number');
  expect(typeof product.stock).toBe('number');

  expect(product).toHaveProperty('category');
  expect(product.category.name).toBe('Women');

  expect(product).toHaveProperty('brand');
  expect(product.brand.name).toBe('Stride & Co');

  expect(product).toHaveProperty('status', 'active');

  console.log('Product Details Test Completed');
});
