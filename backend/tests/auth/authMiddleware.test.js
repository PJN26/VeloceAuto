const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const { authenticateUser, authorizeRoles } = require('../../src/middleware/authMiddleware');

describe('Auth Middlewares', () => {
  let app;
  const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

  beforeAll(() => {
    app = express();
    app.use(express.json());

    app.get('/protected', authenticateUser, (req, res) => {
      res.status(200).json({ success: true, user: req.user });
    });

    app.get('/admin', authenticateUser, authorizeRoles('admin'), (req, res) => {
      res.status(200).json({ success: true, message: 'Admin page' });
    });

    app.get('/staff', authenticateUser, authorizeRoles('admin', 'manager'), (req, res) => {
      res.status(200).json({ success: true, message: 'Staff page' });
    });
  });

  describe('authenticateUser', () => {
    it('should pass and attach user if token is valid', async () => {
      const payload = { id: 'user123', email: 'user@example.com', role: 'customer' };
      const token = jwt.sign(payload, JWT_SECRET);

      const res = await request(app)
        .get('/protected')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.id).toBe(payload.id);
      expect(res.body.user.email).toBe(payload.email);
    });

    it('should fail if Authorization header is missing', async () => {
      const res = await request(app).get('/protected');

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHENTICATED');
    });

    it('should fail if token is not Bearer type', async () => {
      const res = await request(app)
        .get('/protected')
        .set('Authorization', 'Basic credentials');

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHENTICATED');
    });

    it('should fail if token is invalid or malformed', async () => {
      const res = await request(app)
        .get('/protected')
        .set('Authorization', 'Bearer invalidtokenhere');

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHENTICATED');
    });
  });

  describe('authorizeRoles', () => {
    it('should allow access if user has required role', async () => {
      const payload = { id: 'admin123', email: 'admin@example.com', role: 'admin' };
      const token = jwt.sign(payload, JWT_SECRET);

      const res = await request(app)
        .get('/admin')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should allow access if user has one of multiple authorized roles', async () => {
      const payload = { id: 'manager123', email: 'mgr@example.com', role: 'manager' };
      const token = jwt.sign(payload, JWT_SECRET);

      const res = await request(app)
        .get('/staff')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should deny access if user role is not authorized', async () => {
      const payload = { id: 'user123', email: 'usr@example.com', role: 'customer' };
      const token = jwt.sign(payload, JWT_SECRET);

      const res = await request(app)
        .get('/admin')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    });
  });
});
