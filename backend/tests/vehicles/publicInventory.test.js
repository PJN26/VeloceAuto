const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('Public Inventory & Protected Purchase API', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let adminToken;
  let customerToken;
  let adminUser;
  let customerUser;
  let mockDealershipId;
  let targetVehicleId;

  beforeEach(async () => {
    // Insert mock dealership
    const dealRes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Test Dealership',
      address: '123 Main St',
      city: 'Detroit',
      state: 'MI',
      country: 'USA',
      phone: '313-555-0000',
      latitude: 42.33,
      longitude: -83.05,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    mockDealershipId = dealRes.insertedId;

    // Insert admin user
    const adminRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'hashedpassword',
      role: 'admin',
      dealershipId: mockDealershipId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    adminUser = { id: adminRes.insertedId, email: 'admin@example.com', role: 'admin' };
    adminToken = jwt.sign(adminUser, JWT_SECRET);

    // Insert customer user
    const customerRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Customer User',
      email: 'customer@example.com',
      password: 'hashedpassword',
      role: 'customer',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    customerUser = { id: customerRes.insertedId, email: 'customer@example.com', role: 'customer' };
    customerToken = jwt.sign(customerUser, JWT_SECRET);

    // Insert mock vehicle
    const vehicleRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Toyota',
      model: 'Corolla',
      year: 2024,
      vin: '1234567890ABCDEFG',
      color: 'Blue',
      price: 25000,
      mileage: 10,
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      bodyType: 'Sedan',
      status: 'available',
      quantity: 5,
      description: 'Brand new sedan',
      images: ['https://example.com/image1.jpg'],
      dealership: mockDealershipId,
      createdBy: adminUser.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    targetVehicleId = vehicleRes.insertedId;
  });

  it('anonymous users can browse inventory', async () => {
    const res = await request(app).get('/api/vehicles');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toBeDefined();
    expect(res.body.data.vehicles.length).toBeGreaterThan(0);
  });

  it('anonymous users can search vehicles', async () => {
    const res = await request(app).get('/api/vehicles/search?make=Toyota');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toBeDefined();
    expect(res.body.data.vehicles.length).toBeGreaterThan(0);
  });

  it('anonymous users can view vehicle details', async () => {
    const res = await request(app).get(`/api/vehicles/${targetVehicleId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicle).toBeDefined();
    expect(res.body.data.vehicle.make).toBe('Toyota');
  });

  it('anonymous users can view nearby recommendations', async () => {
    await mongoose.connection.db.collection('vehicles').updateOne(
      { _id: targetVehicleId },
      { $set: { quantity: 0 } }
    );
    const res = await request(app).get(`/api/vehicles/${targetVehicleId}/nearby`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.sameCars).toBeDefined();
    expect(res.body.data.similarCars).toBeDefined();
  });

  it('anonymous users cannot purchase', async () => {
    const res = await request(app).post(`/api/vehicles/${targetVehicleId}/purchase`);
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
  });

  it('authenticated users can purchase', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${targetVehicleId}/purchase`)
      .set('Authorization', `Bearer ${customerToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('unauthorized purchase returns 401', async () => {
    const res = await request(app).post(`/api/vehicles/${targetVehicleId}/purchase`);
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('existing admin functionality still works', async () => {
    const newVehicle = {
      make: 'Ford',
      model: 'Mustang',
      year: 2024,
      vin: 'VINADMIN123456789',
      color: 'Red',
      price: 45000,
      mileage: 5,
      fuelType: 'Gasoline',
      transmission: 'Manual',
      bodyType: 'Coupe',
      status: 'available',
      quantity: 2,
    };
    
    const failRes = await request(app).post('/api/vehicles').send(newVehicle);
    expect(failRes.statusCode).toBe(401);

    const successRes = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(newVehicle);
    expect(successRes.statusCode).toBe(201);
    expect(successRes.body.success).toBe(true);
  });
});
