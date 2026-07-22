const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('Vehicle Management - Creation', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let adminToken;
  let managerToken;
  let customerToken;
  let adminUser;

  beforeEach(async () => {
    // Insert an admin user
    const adminRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'hashedpassword',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    adminUser = { id: adminRes.insertedId, email: 'admin@example.com', role: 'admin' };
    adminToken = jwt.sign(adminUser, JWT_SECRET);

    // Insert a manager user
    const managerRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Manager User',
      email: 'manager@example.com',
      password: 'hashedpassword',
      role: 'manager',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    managerToken = jwt.sign({ id: managerRes.insertedId, email: 'manager@example.com', role: 'manager' }, JWT_SECRET);

    // Insert a customer user
    const customerRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Customer User',
      email: 'customer@example.com',
      password: 'hashedpassword',
      role: 'customer',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    customerToken = jwt.sign({ id: customerRes.insertedId, email: 'customer@example.com', role: 'customer' }, JWT_SECRET);
  });

  describe('POST /api/vehicles', () => {
    const validVehicle = {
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
      description: 'Brand new sedan',
      images: ['https://example.com/image1.jpg'],
    };

    it('should successfully create a vehicle as admin', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(validVehicle);

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle).toBeDefined();
      expect(res.body.data.vehicle.make).toBe(validVehicle.make);
      expect(res.body.data.vehicle.vin).toBe(validVehicle.vin);
      expect(res.body.data.vehicle.createdBy).toBe(adminUser.id.toString());
    });

    it('should successfully create a vehicle as manager', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${managerToken}`)
        .send({ ...validVehicle, vin: 'DIFFERENTVIN12345' });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle).toBeDefined();
    });

    it('should fail with 401 if unauthenticated', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .send(validVehicle);

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHENTICATED');
    });

    it('should fail with 403 if user is customer', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${customerToken}`)
        .send(validVehicle);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should fail with 400 on validation failure (missing required fields)', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          make: '',
          model: '',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should fail with 400 on validation failure (invalid year, negative price/mileage)', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          ...validVehicle,
          year: 1800,
          price: -100,
          mileage: -5,
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should fail with 400 on duplicate VIN', async () => {
      // Create first vehicle
      await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(validVehicle);

      // Try to create second vehicle with same VIN
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          ...validVehicle,
          model: 'Different Model',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });
});
