const express = require('express');
const vehicleController = require('../controllers/vehicleController');
const {
  createVehicleSchema,
  updateVehicleSchema,
  searchVehicleSchema,
} = require('../validators/vehicleValidators');
const validate = require('../middleware/validate');
const { authenticateUser, authorizeRoles } = require('../middleware/authMiddleware');
const uploadImage = require('../middleware/upload');

const { idParamSchema, restockSchema } = require('../validators/inventoryValidators');

const router = express.Router();

router.post(
  '/:id/purchase',
  authenticateUser,
  validate({ params: idParamSchema }),
  vehicleController.purchase
);

router.post(
  '/:id/restock',
  authenticateUser,
  authorizeRoles('admin'),
  validate({ params: idParamSchema, body: restockSchema }),
  vehicleController.restock
);

router.post(
  '/',
  authenticateUser,
  authorizeRoles('admin', 'manager'),
  uploadImage,
  validate({ body: createVehicleSchema }),
  vehicleController.create
);

router.get('/', vehicleController.list);

router.get(
  '/search',
  validate({ query: searchVehicleSchema }),
  vehicleController.search
);

router.get('/:id', vehicleController.getById);

router.get(
  '/:id/nearby',
  validate({ params: idParamSchema }),
  vehicleController.getNearbyRecommendations
);

router.put(
  '/:id',
  authenticateUser,
  authorizeRoles('admin', 'manager'),
  uploadImage,
  validate({ body: updateVehicleSchema }),
  vehicleController.update
);

router.delete('/:id', authenticateUser, authorizeRoles('admin'), vehicleController.delete);

module.exports = router;
