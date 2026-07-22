const request = require('supertest');
const app = require('../../src/app');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

describe('POST /api/auth/login', () => {
  const testUser = {
    name: 'Login User',
    email: 'login@example.com',
    password: 'Password123!'
  };

  beforeEach(async () => {
    const passwordHash = await bcrypt.hash(testUser.password, 12);
    await mongoose.connection.db.collection('users').insertOne({
      name: testUser.name,
      email: testUser.email,
      password: passwordHash,
      role: 'customer',
      createdAt: new Date(),
      updatedAt: new Date()
    });
  });

  it('should login successfully and return token and user profile', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUser.email,
        password: testUser.password
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user).toBeDefined();
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.user.password).toBeUndefined();
  });

  it('should fail with wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUser.email,
        password: 'WrongPassword!'
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
  });

  it('should fail with unknown email', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'unknown@example.com',
        password: testUser.password
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
  });

  it('should fail with validation errors', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'not-an-email',
        password: ''
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
