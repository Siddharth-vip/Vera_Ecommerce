
import { test, expect } from '../../../fixtures/api.fixture';

test('AUTH-004 - Retrieve authenticated admin profile', async ({ api }) => {

  // Step 1: Read admin credentials
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  expect(email).toBeTruthy();
  expect(password).toBeTruthy();

  // Step 2: Login to obtain a fresh authentication token
  const loginResponse = await api.post('/api/auth/login', {
    data: {
      email,
      password,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  expect(loginBody.success).toBe(true);
  expect(loginBody.token).toBeTruthy();

  const token = loginBody.token;

  // Step 3: Retrieve authenticated admin profile
  const profileResponse = await api.get('/api/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Step 4: Validate HTTP response
  console.log('Admin Profile Status:', profileResponse.status());

  expect(profileResponse.status()).toBe(200);

  // Step 5: Inspect response structure without printing sensitive data
  const profileBody = await profileResponse.json();

  console.log('Profile Response Keys:', Object.keys(profileBody));

  if (profileBody.user) {
    console.log('User Fields:', Object.keys(profileBody.user));
  }

  expect(profileBody.success).toBe(true);

});
