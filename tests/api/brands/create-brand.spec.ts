
import { test, expect } from '../../../fixtures/api.fixture';

test('BRAND-003 - Create a new brand', async ({ api }) => {

  // Admin authentication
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

  // Create a unique temporary brand
  const brandData = {
    name: `Playwright Test Brand ${Date.now()}`,
    description: 'Created through Playwright API testing',
    status: 'active',
    featured: false,
  };

  const response = await api.post('/api/brands/add', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: brandData,
  });

  console.log('Create Brand Status:', response.status());

  const responseBody = await response.json();

  console.log('Create Brand Response:', responseBody);

  expect(response.status()).toBe(201);

  expect(responseBody.message).toBe('Brand created successfully');

  // Validate the returned brand
  const brand = responseBody.brand;

  expect(brand).toBeTruthy();
  expect(brand._id).toBeTruthy();
  expect(brand.name).toBe(brandData.name);

  console.log('Created Brand ID:', brand._id);
  console.log('Created Brand Name:', brand.name);

  console.log('BRAND-003 Completed Successfully');
});
