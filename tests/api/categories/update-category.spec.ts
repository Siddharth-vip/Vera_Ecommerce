
import { test, expect } from '../../../fixtures/api.fixture';

test('CAT-004 - Update an existing category', async ({ api }) => {

  // STEP 1: Admin authentication
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  expect(email).toBeTruthy();
  expect(password).toBeTruthy();

  const loginResponse = await api.post('/api/auth/login', {
    data: { email, password },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  expect(loginBody.success).toBe(true);
  expect(loginBody.token).toBeTruthy();

  const token = loginBody.token;

  console.log('Admin Authentication: Successful');

  // STEP 2: Existing category ID
  const categoryId = '6b28d610739e9a211b388832';

  // STEP 3: Updated category payload
  const updatedCategory = {
    name: 'Playwright Updated Category',
    description: 'Created for API testing',
    status: 'active',
    parent: null,
    displayOrder: 99,
    showOnHome: true,
  };

  // STEP 4: Update category
  const response = await api.put(`/api/categories/${categoryId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: updatedCategory,
  });

  console.log('Update Category Status:', response.status());

  const responseBody = await response.json();

  console.log('Response Message:', responseBody.message);

  // STEP 5: Validate response
  expect(response.status()).toBe(200);
  expect(responseBody.success).toBe(true);
  expect(responseBody.message).toBe('Category updated successfully');

  const category = responseBody.category;

  expect(category._id).toBe(categoryId);
  expect(category.name).toBe(updatedCategory.name);
  expect(category.description).toBe(updatedCategory.description);
  expect(category.status).toBe(updatedCategory.status);
  expect(category.displayOrder).toBe(99);
  expect(category.showOnHome).toBe(true);

  console.log('Updated Category:', category.name);
  console.log('CAT-004 Completed Successfully');

});
