
import { test, expect } from '../../../fixtures/api.fixture';

test('CUST-009 - Customer logout', async ({ api }) => {

  // Step 1: Read customer credentials
  const email = process.env.CUSTOMER_EMAIL;
  const password = process.env.CUSTOMER_PASSWORD;

  expect(email).toBeTruthy();
  expect(password).toBeTruthy();

  // Step 2: Login to obtain a fresh authentication token
  const loginResponse = await api.post(
    '/api/customer/auth/login',
    {
      data: {
        identifier: email,
        password: password,
      },
    }
  );

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  expect(loginBody.success).toBe(true);

  const token = loginBody.token;

  console.log('Customer login successful:', loginBody.success);
  console.log('Authentication token available:', Boolean(token));

  // Step 3: Verify token availability
  expect(
    token,
    'Login did not return an authentication token'
  ).toBeTruthy();

  // Step 4: Send customer logout request
  const logoutResponse = await api.post(
    '/api/customer/auth/logout',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log('Customer Logout Status:', logoutResponse.status());

  // Step 5: Read logout response
  const logoutBody = await logoutResponse.json();

  console.log('Customer Logout Success:', logoutBody.success);
  console.log('Customer Logout Message:', logoutBody.message);

  // Step 6: Validate logout response
  expect(logoutResponse.status()).toBe(200);
  expect(logoutBody.success).toBe(true);
  expect(logoutBody.message).toBe('Signed out.');

});
