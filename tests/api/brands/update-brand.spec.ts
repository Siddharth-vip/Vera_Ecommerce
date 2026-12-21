
import { test, expect } from '../../../fixtures/api.fixture';

test('BRAND-004 - Update an existing brand', async ({ api }) => {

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

  // STEP 2: Existing test brand ID
  const brandId = '6b290f633f3194ab9d573bf3';

  // STEP 3: Update brand details
  const updatedBrandData = {
    name: 'Updated through Playwright API testing',
    description: 'Created for API testing',
    status: 'active',
    featured: false,
  };

  const response = await api.put(`/api/brands/${brandId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: updatedBrandData,
  });

  console.log('Update Brand Status:', response.status());

  const responseBody = await response.json();

  console.log('Update Brand Message:', responseBody.message);

  // STEP 4: Validate response
  expect(response.status()).toBe(200);
  expect(responseBody.message).toBe('Brand updated successfully');

  const brand = responseBody.brand;

  expect(brand).toBeTruthy();
  expect(brand._id).toBe(brandId);
  expect(brand.name).toBe(updatedBrandData.name);
  expect(brand.description).toBe(updatedBrandData.description);
  expect(brand.status).toBe(updatedBrandData.status);
  expect(brand.featured).toBe(updatedBrandData.featured);

  console.log('Updated Brand Name:', brand.name);
  console.log('Updated Brand Status:', brand.status);
  console.log('Updated Brand Featured:', brand.featured);

  console.log('BRAND-004 Completed Successfully');
});
