
import { test, expect } from '../../../fixtures/api.fixture';

test('AUTH-003 - Login with invalid password', async ({ api }) => {
  const response = await api.post('/api/auth/login', {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: 'IncorrectPassword_123!',
    },
  });

  const responseBody = await response.json();

  console.log('Invalid Password Status:', response.status());
  console.log('Invalid Password Response:', responseBody);

  expect(response.status()).toBe(401);
  expect(responseBody.success).toBe(false);
  expect(responseBody.message).toBe('Incorrect email or password.');
  expect(responseBody.token).toBeFalsy();
});
