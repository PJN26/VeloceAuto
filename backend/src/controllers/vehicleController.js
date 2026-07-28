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
      const vehicle = await vehicleService.createVehicle(req.body, req.file, req.user.id);
      return res.status(201).json({
        success: true,
        message: 'Vehicle created successfully',
        data: { vehicle },
      });
    } catch (error) {
      if (error.code === 'NO_ASSOCIATED_DEALERSHIP') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'One or more input fields failed validation rules. Admin has no associated dealership.',
            details: [{ field: 'dealership', issue: error.message }],
          },
        });
      }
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

  /**
   * Search vehicles with filters.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing search results.
   */
  async search(req, res) {
    try {
      const data = await vehicleService.searchVehicles(req.query);
      return res.status(200).json({
        success: true,
        message: 'Search completed successfully',
        data,
      });
    } catch {
      return res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'An unexpected error occurred. Please try again later.',
        },
      });
    }
  }

  /**
   * Retrieve all vehicles with optional filters, pagination, and sorting.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing success/error payload.
   */
  async list(req, res) {
    try {
      const data = await vehicleService.queryVehicles(req.query);
      return res.status(200).json({
        success: true,
        message: 'Vehicles retrieved successfully',
        data,
      });
    } catch {
      return res.status(500).json({
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'An unexpected error occurred. Please try again later.',
        },
      });
    }
  }

  /**
   * Retrieve a single vehicle by its ID.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing success/error payload.
   */
  async getById(req, res) {
    try {
      const vehicle = await vehicleService.getVehicleById(req.params.id);
      return res.status(200).json({
        success: true,
        message: 'Vehicle retrieved successfully',
        data: { vehicle },
      });
    } catch (error) {
      if (error.code === 'INVALID_ID_FORMAT') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: error.message,
          },
        });
      }
      if (error.code === 'NOT_FOUND') {
        return res.status(404).json({
          success: false,
          error: {
            code: 'RESOURCE_NOT_FOUND',
            message: error.message,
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

  /**
   * Update an existing vehicle.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing success/error payload.
   */
  async update(req, res) {
    try {
      const vehicle = await vehicleService.updateVehicle(req.params.id, req.body, req.file);
      return res.status(200).json({
        success: true,
        message: 'Vehicle updated successfully',
        data: { vehicle },
      });
    } catch (error) {
      if (error.code === 'INVALID_ID_FORMAT') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: error.message,
          },
        });
      }
      if (error.code === 'NOT_FOUND') {
        return res.status(404).json({
          success: false,
          error: {
            code: 'RESOURCE_NOT_FOUND',
            message: error.message,
          },
        });
      }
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

  /**
   * Delete a vehicle by ID.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing success/error payload.
   */
  async delete(req, res) {
    try {
      await vehicleService.deleteVehicle(req.params.id);
      return res.status(200).json({
        success: true,
        message: 'Vehicle deleted successfully',
        data: null,
      });
    } catch (error) {
      if (error.code === 'INVALID_ID_FORMAT') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: error.message,
          },
        });
      }
      if (error.code === 'NOT_FOUND') {
        return res.status(404).json({
          success: false,
          error: {
            code: 'RESOURCE_NOT_FOUND',
            message: error.message,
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

  /**
   * Purchase a vehicle by decreasing quantity by exactly 1.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing success/error payload.
   */
  async purchase(req, res) {
    try {
      const vehicle = await vehicleService.purchaseVehicle(req.params.id);
      return res.status(200).json({
        success: true,
        message: 'Vehicle purchased successfully',
        data: { vehicle },
      });
    } catch (error) {
      if (error.code === 'INVALID_ID_FORMAT') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: error.message,
          },
        });
      }
      if (error.code === 'NOT_FOUND') {
        return res.status(404).json({
          success: false,
          error: {
            code: 'RESOURCE_NOT_FOUND',
            message: error.message,
          },
        });
      }
      if (error.code === 'OUT_OF_STOCK') {
        return res.status(409).json({
          success: false,
          error: {
            code: 'OUT_OF_STOCK',
            message: error.message,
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

  /**
   * Restock a vehicle by increasing quantity.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing success/error payload.
   */
  async restock(req, res) {
    try {
      const { quantity } = req.body;
      const vehicle = await vehicleService.restockVehicle(req.params.id, quantity);
      return res.status(200).json({
        success: true,
        message: 'Vehicle restocked successfully',
        data: { vehicle },
      });
    } catch (error) {
      if (error.code === 'INVALID_ID_FORMAT') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: error.message,
          },
        });
      }
      if (error.code === 'NOT_FOUND') {
        return res.status(404).json({
          success: false,
          error: {
            code: 'RESOURCE_NOT_FOUND',
            message: error.message,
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

  /**
   * Get nearby recommendations for an out-of-stock vehicle.
   * @param {Object} req - Express request object.
   * @param {Object} res - Express response object.
   * @returns {Promise<Object>} JSON response containing recommendations.
   */
  async getNearbyRecommendations(req, res) {
    try {
      const recommendations = await vehicleService.getNearbyRecommendations(req.params.id);
      return res.status(200).json({
        success: true,
        message: 'Recommendations retrieved successfully',
        data: recommendations,
      });
    } catch (error) {
      if (error.code === 'INVALID_ID_FORMAT') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: error.message,
          },
        });
      }
      if (error.code === 'NOT_FOUND') {
        return res.status(404).json({
          success: false,
          error: {
            code: 'RESOURCE_NOT_FOUND',
            message: error.message,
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
