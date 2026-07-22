const express = require('express');
const vehicleController = require('../controllers/vehicleController');
const { createVehicleRules } = require('../validators/vehicleValidators');
const validate = require('../middleware/validate');
const { authenticateUser, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
  '/',
  authenticateUser,
  authorizeRoles('admin', 'manager'),
  createVehicleRules,
  validate,
  vehicleController.create
);

router.get(
  '/',
  authenticateUser,
  vehicleController.list
);

router.get(
  '/:id',
  authenticateUser,
  vehicleController.getById
);

module.exports = router;
