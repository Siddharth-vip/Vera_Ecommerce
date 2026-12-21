
import { test, expect } from '../../../fixtures/api.fixture';

test('CAT-005 - Create and delete a category', async ({ api }) => {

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

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  console.log('Admin Authentication: Successful');

  // STEP 2: Create a temporary category
  const createResponse = await api.post('/api/categories/add', {
    headers,
    data: {
      name: 'Playwright Delete Test Category',
      description: 'Temporary category for delete API testing',
      status: 'active',
      parent: null,
      displayOrder: 100,
      showOnHome: false,
    },
  });

  console.log('Create Category Status:', createResponse.status());

  expect(createResponse.status()).toBe(201);

  const createBody = await createResponse.json();

  expect(createBody.success).toBe(true);

  const categoryId = createBody.category._id;

  expect(categoryId).toBeTruthy();

  console.log('Temporary Category ID:', categoryId);

  // STEP 3: Delete the temporary category
  const deleteResponse = await api.delete(
    `/api/categories/${categoryId}`,
    { headers }
  );

  console.log('Delete Category Status:', deleteResponse.status());

  const deleteBody = await deleteResponse.json();

  console.log('Delete Message:', deleteBody.message);

  expect(deleteResponse.status()).toBe(200);
  expect(deleteBody.success).toBe(true);
  expect(deleteBody.message).toBe('Category deleted successfully');

  // STEP 4: Verify deletion
  const verifyResponse = await api.get(
    `/api/categories/${categoryId}`
  );

  console.log('GET Verification Status:', verifyResponse.status());

  expect(verifyResponse.status()).toBe(404);

  console.log('Category deletion verified successfully');
  console.log('CAT-005 Completed Successfully');

});
