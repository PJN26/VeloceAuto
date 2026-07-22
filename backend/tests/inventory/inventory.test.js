const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('Inventory Management', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let adminToken;
  let customerToken;
  let adminUser;
  let customerUser;
  let testVehicleId;
  let outOfStockVehicleId;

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

    // Insert a customer user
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

    // Insert a vehicle with stock
    const vehicleRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Honda',
      model: 'Accord',
      category: 'Sedan',
      year: 2023,
      vin: 'VININVENTORY1',
      price: 28000,
      mileage: 100,
      status: 'available',
      quantity: 3,
      createdBy: adminUser.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    testVehicleId = vehicleRes.insertedId;

    // Insert a vehicle out of stock
    const outOfStockRes = await mongoose.connection.db.collection('vehicles').insertOne({
      make: 'Ford',
      model: 'Mustang',
      category: 'Coupe',
      year: 2024,
      vin: 'VININVENTORY2',
      price: 45000,
      mileage: 50,
      status: 'available',
      quantity: 0,
      createdBy: adminUser.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    outOfStockVehicleId = outOfStockRes.insertedId;
  });

  describe('POST /api/vehicles/:id/purchase', () => {
    it('should successfully purchase a vehicle and decrease quantity by 1', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/purchase`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle).toBeDefined();
      expect(res.body.data.vehicle.quantity).toBe(2);
    });

    it('should return 409 Conflict if vehicle is out of stock', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${outOfStockVehicleId}/purchase`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(409);
      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toBe('Vehicle is out of stock.');
    });

    it('should return 404 if vehicle is not found', async () => {
      const nonExistentId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .post(`/api/vehicles/${nonExistentId}/purchase`)
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 if vehicle ID is invalid format', async () => {
      const res = await request(app)
        .post('/api/vehicles/invalid-id/purchase')
        .set('Authorization', `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 401 if request is unauthorized (no token)', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/purchase`);

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/vehicles/:id/restock', () => {
    it('should successfully restock vehicle as admin', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 5 });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.vehicle.quantity).toBe(8);
    });

    it('should return 403 Forbidden for a customer user', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/restock`)
        .set('Authorization', `Bearer ${customerToken}`)
        .send({ quantity: 5 });

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for invalid quantity (negative)', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: -2 });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for invalid quantity (zero)', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 0 });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for missing quantity', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({});

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 404 if vehicle to restock not found', async () => {
      const nonExistentId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .post(`/api/vehicles/${nonExistentId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 5 });

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 if vehicle ID is invalid format', async () => {
      const res = await request(app)
        .post('/api/vehicles/invalid-id/restock')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 5 });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 401 if request is unauthorized (no token)', async () => {
      const res = await request(app)
        .post(`/api/vehicles/${testVehicleId}/restock`)
        .send({ quantity: 5 });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });
});
