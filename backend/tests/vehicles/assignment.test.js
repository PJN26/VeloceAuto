const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('Automatic Dealership Assignment API tests', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let adminToken;
  let adminNoDealershipToken;
  let customerToken;
  let adminWithDealership;
  let adminNoDealership;
  let mockDealershipId;
  let spoofedDealershipId;

  beforeEach(async () => {
    // 1. Clear relevant database collections
    await mongoose.connection.db.collection('vehicles').deleteMany({});
    await mongoose.connection.db.collection('dealerships').deleteMany({});
    await mongoose.connection.db.collection('users').deleteMany({});

    // 2. Insert mock Dealership
    const dealRes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Veloce Detroit Showroom',
      address: '100 Woodward Ave',
      city: 'Detroit',
      state: 'MI',
      country: 'USA',
      phone: '313-555-0100',
      latitude: 42.3314,
      longitude: -83.0458,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    mockDealershipId = dealRes.insertedId;

    const spoofRes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Spoofed Dealership',
      address: '999 Scam Road',
      city: 'Dearborn',
      state: 'MI',
      country: 'USA',
      phone: '313-555-9999',
      latitude: 42.3223,
      longitude: -83.1763,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    spoofedDealershipId = spoofRes.insertedId;

    // 3. Insert Admin user with Dealership
    const adminRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Admin With Dealership',
      email: 'admin.dealership@example.com',
      password: 'hashedpassword',
      role: 'admin',
      dealershipId: mockDealershipId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    adminWithDealership = {
      id: adminRes.insertedId,
      email: 'admin.dealership@example.com',
      role: 'admin',
    };
    adminToken = jwt.sign(adminWithDealership, JWT_SECRET);

    // 4. Insert Admin user WITHOUT Dealership
    const adminNoRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Admin Without Dealership',
      email: 'admin.nodealership@example.com',
      password: 'hashedpassword',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    adminNoDealership = {
      id: adminNoRes.insertedId,
      email: 'admin.nodealership@example.com',
      role: 'admin',
    };
    adminNoDealershipToken = jwt.sign(adminNoDealership, JWT_SECRET);

    // 5. Insert Customer user
    const custRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Customer User',
      email: 'customer@example.com',
      password: 'hashedpassword',
      role: 'customer',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    customerToken = jwt.sign(
      { id: custRes.insertedId, email: 'customer@example.com', role: 'customer' },
      JWT_SECRET
    );
  });

  const validVehicleData = {
    make: 'Ford',
    model: 'Mustang GT',
    year: 2024,
    vin: 'FORDAUTOASSIGN202',
    color: 'Red',
    price: 45000,
    mileage: 5,
    category: 'Coupe',
    transmission: 'Manual',
    fuelType: 'Gasoline',
    bodyType: 'Coupe',
    status: 'available',
    description: 'Automatic assignment test vehicle',
  };

  describe('POST /api/vehicles', () => {
    it('should successfully create a vehicle and automatically assign it to the admin\'s dealership', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(validVehicleData);

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle).toBeDefined();
      expect(res.body.data.vehicle.dealership).toBe(mockDealershipId.toString());
      expect(res.body.data.vehicle.createdBy).toBe(adminWithDealership.id.toString());
    });

    it('should ignore spoofed dealershipId or dealership inside the request body', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          ...validVehicleData,
          dealership: spoofedDealershipId.toString(),
          dealershipId: spoofedDealershipId.toString(),
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle.dealership).toBe(mockDealershipId.toString());
    });

    it('should fail with 400 validation error if the admin has no associated dealership', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminNoDealershipToken}`)
        .send(validVehicleData);

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
      expect(res.body.error.message).toContain('associated dealership');
    });

    it('should reject request with 403 if user is not authorized role (customer)', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${customerToken}`)
        .send(validVehicleData);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should reject request with 401 if unauthenticated', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .send(validVehicleData);

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });
});
