const { validationResult } = require('express-validator');
const authService = require('../services/AuthService');

class AuthController {
  async register(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'One or more input fields failed validation rules.',
          details: errors.array().map(err => ({ field: err.path || err.param, issue: err.msg }))
        }
      });
    }

    try {
      const user = await authService.registerUser(req.body);
      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: { user }
      });
    } catch (error) {
      if (error.code === 'DUPLICATE_EMAIL') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'One or more input fields failed validation rules.',
            details: [{ field: 'email', issue: error.message }]
          }
        });
      }
      return res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'An unexpected error occurred. Please try again later.'
        }
      });
    }
  }
}

module.exports = new AuthController();
