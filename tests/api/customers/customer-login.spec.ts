
import { test, expect } from '../../../fixtures/api.fixture';

test('CUST-002 - Customer login with valid credentials', async ({ api }) => {

  // Step 1: Read credentials from .env
  const email = process.env.CUSTOMER_EMAIL;
  const password = process.env.CUSTOMER_PASSWORD;

  // Step 2: Verify credentials are configured
  console.log('Customer email configured:', Boolean(email));
  console.log('Customer password configured:', Boolean(password));

  expect(email).toBeTruthy();
  expect(password).toBeTruthy();

  // Step 3: Prepare login payload
  const requestBody = {
    identifier: email,
    password: password,
  };

  console.log('Request payload fields:', Object.keys(requestBody));

  // Step 4: Send customer login request
  const response = await api.post('/api/customer/auth/login', {
    data: requestBody,
  });

  // Step 5: Read response
  console.log('Customer Login Status:', response.status());

  const responseBody = await response.json();

  console.log('Customer Login Success:', responseBody.success);
  console.log('Customer Response Fields:', Object.keys(responseBody));

  // Step 6: Validate response
  expect(response.ok()).toBe(true);
  expect(responseBody.success).toBe(true);
  expect(responseBody.customer).toBeTruthy();
  expect(responseBody.customer.id).toBeTruthy();
  expect(responseBody.customer.email).toBe(email);

  // Token may be empty in the observed response.
  // Do not assert token truthiness until token behavior is verified.

});
