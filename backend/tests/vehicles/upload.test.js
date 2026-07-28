/* global Buffer */
const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('Vehicle Image Upload', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let adminToken;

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

    // Insert an admin user
    const adminRes = await mongoose.connection.db.collection('users').insertOne({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'hashedpassword',
      role: 'admin',
      dealershipId: dealRes.insertedId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    adminToken = jwt.sign({ id: adminRes.insertedId, email: 'admin@example.com', role: 'admin' }, JWT_SECRET);
  });

  it('should upload an image and save the secure url', async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .field('make', 'Honda')
      .field('model', 'Civic')
      .field('year', 2022)
      .field('vin', '1234567890HONDACV')
      .field('price', 22000)
      .field('color', 'Black')
      .field('transmission', 'Manual')
      .field('fuelType', 'Gasoline')
      .field('bodyType', 'Sedan')
      .attach('image', Buffer.from('dummy image content'), 'test.png');

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicle.image).toBe('https://res.cloudinary.com/demo/image/upload/v1572212345/car.png');
  });

  it('should reject file types that are not supported', async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .field('make', 'Honda')
      .field('model', 'Civic')
      .field('year', 2022)
      .field('vin', '1234567890HONDACV')
      .field('price', 22000)
      .field('color', 'Black')
      .field('transmission', 'Manual')
      .field('fuelType', 'Gasoline')
      .field('bodyType', 'Sedan')
      .attach('image', Buffer.from('dummy doc content'), 'test.pdf');

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.message).toContain('Unsupported file type');
  });

  it('should reject files exceeding 5MB', async () => {
    // Generate a buffer larger than 5MB
    const largeBuffer = Buffer.alloc(5.1 * 1024 * 1024);
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .field('make', 'Honda')
      .field('model', 'Civic')
      .field('year', 2022)
      .field('vin', '1234567890HONDACV')
      .field('price', 22000)
      .field('color', 'Black')
      .field('transmission', 'Manual')
      .field('fuelType', 'Gasoline')
      .field('bodyType', 'Sedan')
      .attach('image', largeBuffer, 'test.png');

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.message).toContain('File size limit exceeded');
  });
});
