
import { test, expect } from '../../../fixtures/api.fixture';

test('CUST-001A - Registration with existing mobile number', async ({ api }) => {

  const response = await api.post('/api/customer/auth/register', {
    data: {
      name: 'Duplicate Test Customer',
      email: `duplicate.${Date.now()}@example.com`,
      phone: 'APPROVED_EXISTING_TEST_NUMBER',
      password: 'TestCustomer@123',
    },
  });

  const responseBody = await response.json();

  console.log('Duplicate Registration Status:', response.status());
  console.log('Duplicate Registration Response:', responseBody);

  expect(response.status()).toBe(409);
  expect(responseBody.success).toBe(false);
  expect(responseBody.message).toBe('This mobile number is already registered.');

});
