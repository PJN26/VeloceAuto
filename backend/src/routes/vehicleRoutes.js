const express = require('express');
const vehicleController = require('../controllers/vehicleController');
const {
  createVehicleRules,
  updateVehicleRules,
  searchVehicleRules,
} = require('../validators/vehicleValidators');
const validate = require('../middleware/validate');
const { authenticateUser, authorizeRoles } = require('../middleware/authMiddleware');

const {
  purchaseRules,
  restockRules,
} = require('../validators/inventoryValidators');

const router = express.Router();

router.post(
  '/:id/purchase',
  authenticateUser,
  purchaseRules,
  validate,
  vehicleController.purchase
);

router.post(
  '/:id/restock',
  authenticateUser,
  authorizeRoles('admin'),
  restockRules,
  validate,
  vehicleController.restock
);

router.post(
  '/',
  authenticateUser,
  authorizeRoles('admin', 'manager'),
  createVehicleRules,
  validate,
  vehicleController.create
);

router.get('/', authenticateUser, vehicleController.list);

router.get('/search', authenticateUser, searchVehicleRules, validate, vehicleController.search);

router.get('/:id', authenticateUser, vehicleController.getById);

router.put(
  '/:id',
  authenticateUser,
  authorizeRoles('admin', 'manager'),
  updateVehicleRules,
  validate,
  vehicleController.update
);

router.delete('/:id', authenticateUser, authorizeRoles('admin'), vehicleController.delete);

module.exports = router;
