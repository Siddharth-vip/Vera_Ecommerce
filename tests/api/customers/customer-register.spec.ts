
import { test, expect } from '../../../fixtures/api.fixture';

test('CUST-001 - Customer registration', async ({ api }) => {

  const response = await api.post('/api/customer/auth/register', {
    data: {
      name: 'Vera Test Customer',
      email: `vera.test.${Date.now()}@example.com`,
      phone: '9876587240',
      password: 'TestCustomer@123',
    },
  });

  console.log('Registration Status:', response.status());

  const responseBody = await response.json();
  console.log('Registration Error Response:', responseBody);

  console.log('Registration Success:', responseBody.success);
  console.log('Customer Fields:', Object.keys(responseBody.customer || {}));

  expect(response.status()).toBe(201);
  expect(responseBody.success).toBe(true);
  expect(responseBody.customer).toBeTruthy();
  expect(responseBody.customer.id).toBeTruthy();
  expect(responseBody.customer.name).toBe('Vera Test Customer');
  expect(responseBody.customer.email).toContain('vera.test.');
});
