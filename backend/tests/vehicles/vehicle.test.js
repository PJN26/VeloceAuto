const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('Vehicle Management', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let adminToken;
  let managerToken;
  let customerToken;
  let adminUser;

  let mockDealershipId;

  beforeEach(async () => {
    // Insert a mock dealership
    const dealRes = await mongoose.connection.db.collection('dealerships').insertOne({
      name: 'Base Dealership',
      address: '100 Base Blvd',
      city: 'Detroit',
      state: 'MI',
      country: 'USA',
      phone: '313-555-9000',
      latitude: 42.0,
      longitude: -83.0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    mockDealershipId = dealRes.insertedId;

    // Insert an admin user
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

    // Insert a manager user
    const managerRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Manager User',
      email: 'manager@example.com',
      password: 'hashedpassword',
      role: 'manager',
      dealershipId: mockDealershipId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    managerToken = jwt.sign(
      { id: managerRes.insertedId, email: 'manager@example.com', role: 'manager' },
      JWT_SECRET
    );

    // Insert a customer user
    const customerRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Customer User',
      email: 'customer@example.com',
      password: 'hashedpassword',
      role: 'customer',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    customerToken = jwt.sign(
      { id: customerRes.insertedId, email: 'customer@example.com', role: 'customer' },
      JWT_SECRET
    );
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
      const res = await request(app).post('/api/vehicles').send(validVehicle);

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

  describe('GET /api/vehicles/:id', () => {
    let vehicleId;
    const testVehicle = {
      make: 'Ford',
      model: 'Mustang',
      year: 2023,
      vin: 'VIN12345RETRIEVAL',
      price: 45000,
      mileage: 100,
      status: 'available',
    };

    beforeEach(async () => {
      const res = await mongoose.connection.db.collection('vehicles').insertOne({
        ...testVehicle,
        createdBy: adminUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      vehicleId = res.insertedId;
    });

    it('should successfully get a vehicle by ID', async () => {
      const res = await request(app)
        .get(`/api/vehicles/${vehicleId}`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle).toBeDefined();
      expect(res.body.data.vehicle.make).toBe(testVehicle.make);
      expect(res.body.data.vehicle.vin).toBe(testVehicle.vin);
    });

    it('should fail with 404 for a non-existent vehicle ID', async () => {
      const nonExistentId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/vehicles/${nonExistentId}`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('RESOURCE_NOT_FOUND');
    });

    it('should fail with 400 for an invalid ID format', async () => {
      const res = await request(app)
        .get('/api/vehicles/invalid-id-format')
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('GET /api/vehicles', () => {
    beforeEach(async () => {
      // Insert multiple vehicles for pagination, filtering, sorting, searching
      await mongoose.connection.db.collection('vehicles').insertMany([
        {
          make: 'Toyota',
          model: 'Corolla',
          year: 2022,
          vin: 'VINPAGINATION1',
          price: 20000,
          mileage: 15000,
          status: 'available',
          description: 'Reliable sedan',
          createdBy: adminUser.id,
          createdAt: new Date('2026-07-01'),
          updatedAt: new Date(),
        },
        {
          make: 'Honda',
          model: 'Civic',
          year: 2023,
          vin: 'VINPAGINATION2',
          price: 24000,
          mileage: 5000,
          status: 'reserved',
          description: 'Sporty compact',
          createdBy: adminUser.id,
          createdAt: new Date('2026-07-02'),
          updatedAt: new Date(),
        },
        {
          make: 'Toyota',
          model: 'Camry',
          year: 2024,
          vin: 'VINPAGINATION3',
          price: 28000,
          mileage: 200,
          status: 'available',
          description: 'Spacious midsize sedan',
          createdBy: adminUser.id,
          createdAt: new Date('2026-07-03'),
          updatedAt: new Date(),
        },
      ]);
    });

    it('should support pagination (page and limit)', async () => {
      const res = await request(app)
        .get('/api/vehicles?page=1&limit=2')
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicles).toHaveLength(2);
      expect(res.body.data.pagination).toEqual({
        currentPage: 1,
        limit: 2,
        totalPages: 2,
        totalResults: 3,
        hasNextPage: true,
        hasPrevPage: false,
      });
    });

    it('should support filtering (make, year, status, price range)', async () => {
      // Filter by make
      const resMake = await request(app)
        .get('/api/vehicles?make=Toyota')
        .set('Authorization', `Bearer ${customerToken}`);
      expect(resMake.body.data.vehicles).toHaveLength(2);
      expect(resMake.body.data.vehicles.every((v) => v.make === 'Toyota')).toBe(true);

      // Filter by status
      const resStatus = await request(app)
        .get('/api/vehicles?status=reserved')
        .set('Authorization', `Bearer ${customerToken}`);
      expect(resStatus.body.data.vehicles).toHaveLength(1);
      expect(resStatus.body.data.vehicles[0].model).toBe('Civic');

      // Filter by price range
      const resPrice = await request(app)
        .get('/api/vehicles?minPrice=22000&maxPrice=26000')
        .set('Authorization', `Bearer ${customerToken}`);
      expect(resPrice.body.data.vehicles).toHaveLength(1);
      expect(resPrice.body.data.vehicles[0].model).toBe('Civic');
    });

    it('should support sorting (price desc, price asc)', async () => {
      const resDesc = await request(app)
        .get('/api/vehicles?sort=price&order=desc')
        .set('Authorization', `Bearer ${customerToken}`);
      expect(resDesc.body.data.vehicles[0].price).toBe(28000);
      expect(resDesc.body.data.vehicles[2].price).toBe(20000);

      const resAsc = await request(app)
        .get('/api/vehicles?sort=price&order=asc')
        .set('Authorization', `Bearer ${customerToken}`);
      expect(resAsc.body.data.vehicles[0].price).toBe(20000);
      expect(resAsc.body.data.vehicles[2].price).toBe(28000);
    });

    it('should support fuzzy searching', async () => {
      const resSearch = await request(app)
        .get('/api/vehicles?search=sedan')
        .set('Authorization', `Bearer ${customerToken}`);
      expect(resSearch.body.data.vehicles).toHaveLength(2);
    });

    it('should return empty result when no vehicles match', async () => {
      const res = await request(app)
        .get('/api/vehicles?make=Ferrari')
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicles).toHaveLength(0);
      expect(res.body.data.pagination.totalResults).toBe(0);
    });
  });

  describe('PUT /api/vehicles/:id', () => {
    let vehicleId;
    const testVehicle = {
      make: 'Honda',
      model: 'Accord',
      year: 2021,
      vin: 'VINUPDATE12345',
      price: 22000,
      mileage: 30000,
      status: 'available',
    };

    beforeEach(async () => {
      const res = await mongoose.connection.db.collection('vehicles').insertOne({
        ...testVehicle,
        createdBy: adminUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      vehicleId = res.insertedId;
    });

    it('should successfully update a vehicle as admin', async () => {
      const res = await request(app)
        .put(`/api/vehicles/${vehicleId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          price: 21000,
          color: 'Red',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle.price).toBe(21000);
      expect(res.body.data.vehicle.color).toBe('Red');
    });

    it('should successfully update a vehicle as manager', async () => {
      const res = await request(app)
        .put(`/api/vehicles/${vehicleId}`)
        .set('Authorization', `Bearer ${managerToken}`)
        .send({
          price: 21500,
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle.price).toBe(21500);
    });

    it('should fail with 401 if unauthenticated', async () => {
      const res = await request(app).put(`/api/vehicles/${vehicleId}`).send({ price: 21000 });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHENTICATED');
    });

    it('should fail with 403 if user is customer', async () => {
      const res = await request(app)
        .put(`/api/vehicles/${vehicleId}`)
        .set('Authorization', `Bearer ${customerToken}`)
        .send({ price: 21000 });

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should fail with 400 on validation failure', async () => {
      const res = await request(app)
        .put(`/api/vehicles/${vehicleId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          year: 1700,
          price: -50,
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('DELETE /api/vehicles/:id', () => {
    let vehicleId;
    const testVehicle = {
      make: 'Nissan',
      model: 'Altima',
      year: 2020,
      vin: 'VINDELETE12345',
      price: 18000,
      mileage: 40000,
      status: 'available',
    };

    beforeEach(async () => {
      const res = await mongoose.connection.db.collection('vehicles').insertOne({
        ...testVehicle,
        createdBy: adminUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      vehicleId = res.insertedId;
    });

    it('should successfully delete a vehicle as admin', async () => {
      const res = await request(app)
        .delete(`/api/vehicles/${vehicleId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toBeNull();

      // Verify actually deleted
      const check = await mongoose.connection.db.collection('vehicles').findOne({ _id: vehicleId });
      expect(check).toBeNull();
    });

    it('should fail with 403 as manager', async () => {
      const res = await request(app)
        .delete(`/api/vehicles/${vehicleId}`)
        .set('Authorization', `Bearer ${managerToken}`);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should fail with 401 if unauthenticated', async () => {
      const res = await request(app).delete(`/api/vehicles/${vehicleId}`);

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHENTICATED');
    });
  });
});
