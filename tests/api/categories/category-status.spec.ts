
import { test, expect } from '../../../fixtures/api.fixture';

test('CAT-006 - Update category status to inactive', async ({ api }) => {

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
  const token = loginBody.token;

  expect(token).toBeTruthy();

  console.log('Admin Authentication: Successful');

  // STEP 2: Update category status
  const categoryId = '6b290951727f52a7674a27ff';

  const updateResponse = await api.put(
    `/api/categories/${categoryId}`,
    {
      multipart: {
        name: 'temproary',
        description: '',
        status: 'inactive',
        parent: '',
        displayOrder: '0',
        showOnHome: 'true',
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log('Category Status Update:', updateResponse.status());

  const updateBody = await updateResponse.json();

  console.log('Update Message:', updateBody.message);
  console.log('Updated Status:', updateBody.category?.status);

  expect(updateResponse.status()).toBe(200);
  expect(updateBody.success).toBe(true);
  expect(updateBody.category.status).toBe('inactive');

  // STEP 3: GET verification
  const getResponse = await api.get(
    `/api/categories/${categoryId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log('GET Verification Status:', getResponse.status());

  expect(getResponse.status()).toBe(200);

  const getBody = await getResponse.json();

  expect(getBody.success).toBe(true);
  expect(getBody.category.status).toBe('inactive');

  console.log('Verified Category Status:', getBody.category.status);
  console.log('CAT-006 Completed Successfully');

});
