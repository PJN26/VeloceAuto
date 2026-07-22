const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('GET /api/vehicles/search', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let token;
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
    token = jwt.sign(adminUser, JWT_SECRET);

    // Insert sample vehicles with category field
    await mongoose.connection.db.collection('vehicles').insertMany([
      {
        make: 'Toyota',
        model: 'Corolla',
        category: 'Sedan',
        year: 2022,
        vin: 'VINSEARCH1',
        price: 20000,
        mileage: 15000,
        status: 'available',
        createdBy: adminUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        make: 'Honda',
        model: 'Civic',
        category: 'Sedan',
        year: 2023,
        vin: 'VINSEARCH2',
        price: 24000,
        mileage: 5000,
        status: 'reserved',
        createdBy: adminUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        make: 'Toyota',
        model: 'RAV4',
        category: 'SUV',
        year: 2024,
        vin: 'VINSEARCH3',
        price: 32000,
        mileage: 200,
        status: 'available',
        createdBy: adminUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  });

  it('should search successfully by make', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?make=Toyota')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toHaveLength(2);
    expect(res.body.data.vehicles.every(v => v.make === 'Toyota')).toBe(true);
  });

  it('should search successfully by model', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?model=Civic')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toHaveLength(1);
    expect(res.body.data.vehicles[0].model).toBe('Civic');
  });

  it('should search successfully by category', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?category=SUV')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toHaveLength(1);
    expect(res.body.data.vehicles[0].category).toBe('SUV');
  });

  it('should search successfully by price range', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?minPrice=22000&maxPrice=30000')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toHaveLength(1);
    expect(res.body.data.vehicles[0].model).toBe('Civic');
  });

  it('should search successfully by combined filters', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?make=Toyota&category=SUV')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toHaveLength(1);
    expect(res.body.data.vehicles[0].model).toBe('RAV4');
  });

  it('should return empty result when no vehicles match', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?make=Ferrari')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicles).toHaveLength(0);
  });

  it('should fail with 400 when query parameters are invalid', async () => {
    // minPrice negative
    const res1 = await request(app)
      .get('/api/vehicles/search?minPrice=-10')
      .set('Authorization', `Bearer ${token}`);
    expect(res1.statusCode).toBe(400);
    expect(res1.body.success).toBe(false);
    expect(res1.body.error.code).toBe('VALIDATION_ERROR');

    // maxPrice < minPrice
    const res2 = await request(app)
      .get('/api/vehicles/search?minPrice=30000&maxPrice=10000')
      .set('Authorization', `Bearer ${token}`);
    expect(res2.statusCode).toBe(400);
    expect(res2.body.success).toBe(false);
    expect(res2.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('should fail with 401 when request is unauthorized', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?make=Toyota');

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
  });
});
