const express = require('express');
const authController = require('../controllers/authController');
const { registerSchema, loginSchema } = require('../validators/authValidators');
const validate = require('../middleware/validate');
const { authenticateUser } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', validate({ body: registerSchema }), authController.register);
router.post('/login', validate({ body: loginSchema }), authController.login);
router.get('/profile', authenticateUser, authController.getProfile);

module.exports = router;
