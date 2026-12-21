
import { test, expect } from '../../../fixtures/api.fixture';

test('CAT-002 - Get category details', async ({ api }) => {
  const categoryId = '6acc70fa8394568caf1fd5d1';

  const response = await api.get(`/api/categories/${categoryId}`);

  console.log('Category Details Status:', response.status());

  const responseBody = await response.json();

  console.log('Response Success:', responseBody.success);
  console.log('Category Name:', responseBody.category?.name);
  console.log('Category Status:', responseBody.category?.status);

  expect(response.status()).toBe(200);
  expect(responseBody.success).toBe(true);
  expect(responseBody.category).toBeTruthy();
  expect(responseBody.category._id).toBe(categoryId);
  expect(responseBody.category.name).toBe('Electronics');
  expect(responseBody.category.status).toBe('active');

  console.log('CAT-002 Completed Successfully');
});
