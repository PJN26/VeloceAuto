const vehicleService = require('../services/VehicleService');

/**
 * Controller to handle all vehicle-related HTTP requests.
 */
class VehicleController {
  /**
   * Create a new vehicle.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing success/error payload.
   */
  async create(req, res) {
    try {
      const vehicle = await vehicleService.createVehicle(req.body, req.user.id);
      return res.status(201).json({
        success: true,
        message: 'Vehicle created successfully',
        data: { vehicle },
      });
    } catch (error) {
      if (error.code === 'DUPLICATE_VIN') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'One or more input fields failed validation rules.',
            details: [{ field: 'vin', issue: error.message }],
          },
        });
      }
      return res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'An unexpected error occurred. Please try again later.',
        },
      });
    }
  }
}

module.exports = new VehicleController();
