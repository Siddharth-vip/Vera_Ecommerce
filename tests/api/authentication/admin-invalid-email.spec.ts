
import { test, expect } from '../../../fixtures/api.fixture';

test('AUTH-002 - Login with invalid email', async ({ api }) => {

  const response = await api.post('/api/auth/login', {
    data: {
      email: 'invalid.admin@example.com',
      password: process.env.ADMIN_PASSWORD,
    },
  });

  const responseBody = await response.json();

  console.log('Invalid Email Status:', response.status());
  console.log('Invalid Email Response:', responseBody);

  // Login must be rejected
  expect(response.ok()).toBe(false);
  expect(responseBody.success).toBe(false);
  expect(responseBody.token).toBeFalsy();

});
