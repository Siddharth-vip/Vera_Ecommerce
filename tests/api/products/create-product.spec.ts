
import { test, expect } from '../../../fixtures/api.fixture';

test('PROD-004 - Create a new product', async ({ api }) => {

  // STEP 1: Read admin credentials
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  expect(email).toBeTruthy();
  expect(password).toBeTruthy();

  // STEP 2: Login as admin
  const loginResponse = await api.post('/api/auth/login', {
    data: {
      email,
      password,
    },
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  expect(loginBody.success).toBe(true);
  expect(loginBody.token).toBeTruthy();

  const token = loginBody.token;

  console.log('Admin Authentication: Successful');

  // STEP 3: Prepare product details
  const productData = {
    name: 'Playwright Test Dress',
    shortDescription: 'Created through Playwright API testing',
    category: '6b226ba4eca679fb93fe7d66',
    subcategory: '6b226ba6eca679fb93fe7d77',
    brand: '6b28c266f5741077ea5e709e',
    status: 'active',
    price: 19,
    mrp: 25,
    stock: 20,
    lowStockThreshold: 10,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [],
    specifications: [],
    isFeatured: false,
    isTrending: false,
    isNewArrival: false,
    isBestSeller: false,
    existingImages: [],
  };

  // STEP 4: Create product with admin token
  const response = await api.post('/api/products', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: productData,
  });

  console.log('Create Product Status:', response.status());

  const responseBody = await response.json();

  console.log('Response Message:', responseBody.message);

  // STEP 5: Validate product creation
  expect(response.status()).toBe(201);
  expect(responseBody.message).toBe('Product created successfully');

  const product = responseBody.product;

  expect(product).toBeTruthy();
  expect(product._id).toBeTruthy();
  expect(product.name).toBe(productData.name);
  expect(product.price).toBe(productData.price);
  expect(product.mrp).toBe(productData.mrp);
  expect(product.stock).toBe(productData.stock);
  expect(product.category._id).toBe(productData.category);
  expect(product.brand._id).toBe(productData.brand);
  expect(product.status).toBe(productData.status);

  console.log('Created Product ID:', product._id);
  console.log('Created Product Name:', product.name);
  console.log('PROD-004 Completed Successfully');

});
