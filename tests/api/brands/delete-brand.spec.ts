
import { test, expect } from '../../../fixtures/api.fixture';

test('BRAND-005 - Create and delete a temporary brand', async ({ api }) => {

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

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  // STEP 2: Create a temporary brand
  const brandData = {
    name: `Playwright Delete Test ${Date.now()}`,
    description: 'Temporary brand for deletion API testing',
    status: 'active',
    featured: false,
  };

  const createResponse = await api.post('/api/brands/add', {
    headers,
    data: brandData,
  });

  console.log('Create Brand Status:', createResponse.status());

  expect(createResponse.status()).toBe(201);

  const createBody = await createResponse.json();
  const brandId = createBody.brand._id;

  expect(brandId).toBeTruthy();

  console.log('Temporary Brand ID:', brandId);

  // STEP 3: Delete the temporary brand
  const deleteResponse = await api.delete(`/api/brands/${brandId}`, {
    headers,
  });

  console.log('Delete Brand Status:', deleteResponse.status());

  const deleteBody = await deleteResponse.json();

  console.log('Delete Message:', deleteBody.message);

  expect(deleteResponse.status()).toBe(200);
  expect(deleteBody.message).toBe('Brand deleted successfully');

  // STEP 4: Verify that the brand no longer exists
  const verifyResponse = await api.get(`/api/brands/${brandId}`, {
    headers,
  });

  console.log('GET Verification Status:', verifyResponse.status());

  expect(verifyResponse.status()).toBe(404);

  console.log('Brand deletion verified successfully');
  console.log('BRAND-005 Completed Successfully');
});
