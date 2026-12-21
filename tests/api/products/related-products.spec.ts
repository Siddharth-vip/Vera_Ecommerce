
import { test, expect } from '../../../fixtures/api.fixture';

test('PROD-002 - Get related products', async ({ api }) => {
  const productId = '6b2649773ff3e28ece352020';

  const response = await api.get(
    `/api/products/${productId}/related`
  );

  console.log('Related Products Status:', response.status());

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  console.log('Related Products Count:', responseBody.count);

  expect(responseBody).toHaveProperty('count');
  expect(responseBody).toHaveProperty('products');

  expect(Array.isArray(responseBody.products)).toBe(true);
  expect(responseBody.count).toBe(responseBody.products.length);

  expect(responseBody.count).toBeGreaterThan(0);

  for (const product of responseBody.products) {
    expect(product).toHaveProperty('_id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(product).toHaveProperty('category');

    expect(product.category.name).toBe('Women');
    expect(product._id).not.toBe(productId);
  }

  console.log(
    'Related Product Names:',
    responseBody.products.map((product: { name: string }) => product.name)
  );

  console.log('Related Products Test Completed');
});
