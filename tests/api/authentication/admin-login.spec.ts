
import { test, expect } from '../../../fixtures/api.fixture';

test('AUTH-001 - Login with valid admin credentials', async ({ api }) => {

  // Read credentials from environment variables
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  // Verify credentials are configured
  expect(email, 'ADMIN_EMAIL must be configured in .env').toBeTruthy();
  expect(password, 'ADMIN_PASSWORD must be configured in .env').toBeTruthy();

  // Send admin login request
  const response = await api.post('/api/auth/login', {
    data: {
      email,
      password,
    },
  });

  // Validate HTTP status
  expect(response.status()).toBe(200);

  // Read response body
  const responseBody = await response.json();

  // Validate login success
  expect(responseBody.success).toBe(true);

  // Validate JWT token is returned
  expect(responseBody.token).toBeTruthy();
  expect(typeof responseBody.token).toBe('string');

  // Validate admin details
  expect(responseBody.user).toBeTruthy();
  expect(responseBody.user.id).toBeTruthy();
  expect(responseBody.user.name).toBe('Super Admin');
  expect(responseBody.user.email).toBe(email);
  expect(responseBody.user.role).toBe('super_admin');

  console.log('AUTH-001: Admin login successful');
  console.log('Admin Role:', responseBody.user.role);
  console.log('Admin Name:', responseBody.user.name);

});
