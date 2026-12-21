
import { test, expect } from '../../../fixtures/api.fixture';

test('AUTH-005 - Admin logout', async ({ api }) => {

  // Step 1: Login with admin credentials
  const loginResponse = await api.post('/api/auth/login', {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  expect(loginBody.success).toBe(true);
  expect(loginBody.token).toBeTruthy();

  const token = loginBody.token;

  // Step 2: Send logout request
  const logoutResponse = await api.post('/api/auth/logout', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Step 3: Validate response
  const logoutBody = await logoutResponse.json();

  console.log('Logout Status:', logoutResponse.status());
  console.log('Logout Response:', logoutBody);

  expect(logoutResponse.ok()).toBe(true);
  expect(logoutBody.success).toBe(true);
  expect(logoutBody.message).toBe('Signed out.');

});
