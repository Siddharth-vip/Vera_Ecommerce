
import { test, expect } from '../../../fixtures/api.fixture';

test('PROD-006 - Update product stock and low stock threshold', async ({ api }) => {

  // STEP 1: Admin login
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  expect(email).toBeTruthy();
  expect(password).toBeTruthy();

  const loginResponse = await api.post('/api/auth/login', {
    data: { email, password },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  expect(loginBody.success).toBe(true);
  expect(loginBody.token).toBeTruthy();

  const token = loginBody.token;

  console.log('Admin Authentication: Successful');

  // STEP 2: Existing test product
  const productId = '6b28cff8f5741077ea5e753e';

  // STEP 3: Inventory update payload
  const inventoryData = {
    name: 'Playwright Test Dress',
    shortDescription: 'Created through Playwright API testing',
    category: '6b226ba4eca679fb93fe7d66',
    subcategory: '6b226ba6eca679fb93fe7d77',
    brand: '6b28c266f5741077ea5e709e',
    status: 'active',
    price: 19,
    mrp: 25,
    stock: 10,
    lowStockThreshold: 5,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [],
    specifications: [],
    isFeatured: false,
    isTrending: false,
    isNewArrival: false,
    isBestSeller: true,
    existingImages: [],
  };

  // STEP 4: Update inventory
  const response = await api.put(`/api/products/${productId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: inventoryData,
  });

  console.log('Stock Update Status:', response.status());

  const responseBody = await response.json();

  console.log('Response Message:', responseBody.message);

  // STEP 5: Validate update response
  expect(response.status()).toBe(200);
  expect(responseBody.message).toBe('Product updated successfully');

  const product = responseBody.product;

  expect(product._id).toBe(productId);
  expect(product.stock).toBe(10);
  expect(product.lowStockThreshold).toBe(5);

  console.log('Updated Stock:', product.stock);
  console.log('Low Stock Threshold:', product.lowStockThreshold);

  // STEP 6: Verify persistence using GET
  const verifyResponse = await api.get(`/api/products/${productId}`);

  expect(verifyResponse.status()).toBe(200);

  const verifiedProduct = await verifyResponse.json();

  expect(verifiedProduct.stock).toBe(10);
  expect(verifiedProduct.lowStockThreshold).toBe(5);

  console.log('GET Verification: Successful');
  console.log('PROD-006 Completed Successfully');

});
