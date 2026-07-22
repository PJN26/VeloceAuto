const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('GET /api/auth/profile', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';
  let testUser;
  let token;

  beforeEach(async () => {
    testUser = {
      name: 'Profile User',
      email: 'profile@example.com',
      role: 'customer'
    };

    // Insert user to db
    const inserted = await mongoose.connection.db.collection('users').insertOne({
      ...testUser,
      password: 'hashedpasswordhash',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // Create valid token
    token = jwt.sign(
      { id: inserted.insertedId, email: testUser.email, role: testUser.role },
      JWT_SECRET
    );
  });

  it('should return 200 OK and user profile data', async () => {
    const res = await request(app)
      .get('/api/auth/profile')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user).toBeDefined();
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.user.name).toBe(testUser.name);
    expect(res.body.data.user.password).toBeUndefined(); // Omit password checks
  });

  it('should return 401 Unauthorized when token is missing', async () => {
    const res = await request(app).get('/api/auth/profile');

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
  });

  it('should return 401 Unauthorized when token is invalid', async () => {
    const res = await request(app)
      .get('/api/auth/profile')
      .set('Authorization', 'Bearer invalidtoken');

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
  });
});
