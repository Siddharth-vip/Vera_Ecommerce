
import { test, expect } from '../../../fixtures/api.fixture';

test('CAT-003 - Create a new category', async ({ api }) => {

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

  // STEP 2: Category payload
  const categoryData = {
    name: 'Playwright Test Category',
    description: 'Created for API testing',
    status: 'active',
    parent: null,
    displayOrder: 99,
    showOnHome: true,
  };

  // STEP 3: Create category
  const response = await api.post('/api/categories/add', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: categoryData,
  });

  console.log('Create Category Status:', response.status());

  const responseBody = await response.json();

  console.log('Response Message:', responseBody.message);

  // STEP 4: Validate response
  expect(response.status()).toBe(201);
  expect(responseBody.success).toBe(true);
  expect(responseBody.message).toBe('Category created successfully');

  const category = responseBody.category;

  expect(category).toBeTruthy();
  expect(category._id).toBeTruthy();
  expect(category.name).toBe(categoryData.name);
  expect(category.status).toBe('active');
  expect(category.displayOrder).toBe(99);

  console.log('Created Category ID:', category._id);
  console.log('Created Category:', category.name);
  console.log('CAT-003 Completed Successfully');

});
