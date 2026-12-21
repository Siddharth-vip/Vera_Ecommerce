
import { test, expect } from '../../../fixtures/api.fixture';

test('CUST-005 to CUST-008 - Customer Profile and Address Management', async ({ api }) => {

  // STEP 1: Customer Login
  const email = process.env.CUSTOMER_EMAIL;
  const password = process.env.CUSTOMER_PASSWORD;

  expect(email).toBeTruthy();
  expect(password).toBeTruthy();

  const loginResponse = await api.post('/api/customer/auth/login', {
    data: {
      identifier: email,
      password: password,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  expect(loginBody.success).toBe(true);
  expect(loginBody.token).toBeTruthy();

  const token = loginBody.token;

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  console.log('Customer login successful');

  // STEP 2: CUST-005 - Get Customer Profile
  await test.step('CUST-005 - Get Customer Profile', async () => {

    const response = await api.get('/api/customer/auth/me', {
      headers,
    });

    const responseBody = await response.json();

    console.log('CUST-005 Status:', response.status());
    console.log('CUST-005 Success:', responseBody.success);

    expect(response.status()).toBe(200);
    expect(responseBody.success).toBe(true);
    expect(responseBody.customer).toBeTruthy();
    expect(responseBody.customer.email).toBe(email);

    console.log('CUST-005 PASSED');

  });

  // STEP 3: CUST-006 - Update Customer Profile
  await test.step('CUST-006 - Update Customer Profile', async () => {

    const response = await api.put('/api/customer/auth/me', {
      headers,
      data: {
        name: 'Vera Test Customer',
        phone: '9876587240',
        address: 'bharathi nagar',
        city: 'tamil nadu',
        state: '',
        pincode: '',
      },
    });

    const responseBody = await response.json();

    console.log('CUST-006 Status:', response.status());
    console.log('CUST-006 Message:', responseBody.message);

    expect(response.status()).toBe(200);
    expect(responseBody.success).toBe(true);
    expect(responseBody.message).toBe('Profile updated.');
    expect(responseBody.customer).toBeTruthy();

    console.log('CUST-006 PASSED');

  });

  // STEP 4: CUST-007 - Add Customer Address
  let addressId: string;

  await test.step('CUST-007 - Add Customer Address', async () => {

    const testAddress = `Automation Test Street ${Date.now()}`;

    const response = await api.post('/api/customer/auth/addresses', {
      headers,
      data: {
        label: 'Home',
        name: 'Vera Test Customer',
        phone: '9876587240',
        address: testAddress,
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600030',
      },
    });

    const responseBody = await response.json();

    console.log('CUST-007 Status:', response.status());
    console.log('CUST-007 Message:', responseBody.message);

    expect(response.status()).toBe(201);
    expect(responseBody.success).toBe(true);
    expect(responseBody.message).toBe('Address saved.');

    const addresses = responseBody.customer?.addresses;

    expect(addresses).toBeTruthy();

    const createdAddress = addresses.find(
      (address: { address: string; _id: string }) =>
        address.address === testAddress
    );

    expect(createdAddress).toBeTruthy();
    expect(createdAddress._id).toBeTruthy();

    addressId = createdAddress._id;

    console.log('CUST-007 Address created successfully');

  });

  // STEP 5: CUST-008 - Delete Customer Address
  await test.step('CUST-008 - Delete Customer Address', async () => {

    expect(addressId).toBeTruthy();

    const response = await api.delete(
      `/api/customer/auth/addresses/${addressId}`,
      {
        headers,
      }
    );

    const responseBody = await response.json();

    console.log('CUST-008 Status:', response.status());
    console.log('CUST-008 Response:', responseBody);

    expect(response.ok()).toBe(true);
    expect(responseBody.success).toBe(true);

    console.log('CUST-008 PASSED');

  });

});
