const mongoose = require('mongoose');
const vehicleRepository = require('../repositories/VehicleRepository');

class VehicleService {
  /**
   * Creates a new vehicle in the system.
   * @param {Object} vehicleData - The vehicle data.
   * @param {string} userId - The user ID of the creator.
   * @returns {Promise<Object>} The created vehicle document.
   */
  async createVehicle(vehicleData, userId) {
    const { vin } = vehicleData;

    const existingVehicle = await vehicleRepository.findByVin(vin);
    if (existingVehicle) {
      const error = new Error('VIN is already registered');
      error.code = 'DUPLICATE_VIN';
      throw error;
    }

    const vehicle = await vehicleRepository.create({
      ...vehicleData,
      createdBy: userId,
    });

    return vehicle;
  }

  /**
   * Fetches a vehicle by ID.
   * @param {string} id - The vehicle ID.
   * @returns {Promise<Object>} The vehicle document.
   */
  async getVehicleById(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('Invalid vehicle ID format');
      error.code = 'INVALID_ID_FORMAT';
      throw error;
    }

    const vehicle = await vehicleRepository.findById(id);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.code = 'NOT_FOUND';
      throw error;
    }

    return vehicle;
  }

  /**
   * Queries vehicles with pagination, sorting, filtering, and searching.
   * @param {Object} queryParams - The query parameters.
   * @returns {Promise<Object>} Object containing vehicles array and pagination metadata.
   */
  async queryVehicles(queryParams) {
    const {
      page = 1,
      limit = 10,
      sort,
      order = 'desc',
      make,
      model,
      category,
      status,
      year,
      minPrice,
      maxPrice,
      search,
    } = queryParams;

    const filters = {};

    if (make) {
      filters.make = { $regex: make, $options: 'i' };
    }
    if (model) {
      filters.model = { $regex: model, $options: 'i' };
    }
    if (category) {
      filters.category = { $regex: category, $options: 'i' };
    }
    if (status) {
      filters.status = status;
    }
    if (year) {
      filters.year = Number(year);
    }

    // Price range filters
    if (minPrice !== undefined || maxPrice !== undefined) {
      filters.price = {};
      if (minPrice !== undefined) {
        filters.price.$gte = Number(minPrice);
      }
      if (maxPrice !== undefined) {
        filters.price.$lte = Number(maxPrice);
      }
    }

    // Search filter (fuzzy searching model, make, category, and description)
    if (search) {
      filters.$or = [
        { make: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Sorting setup
    const sortObj = {};
    if (sort) {
      sortObj[sort] = order === 'asc' ? 1 : -1;
    } else {
      sortObj.createdAt = -1;
    }

    // Pagination setup
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 10);
    const skip = (pageNum - 1) * limitNum;

    const vehicles = await vehicleRepository.find(filters, {
      skip,
      limit: limitNum,
      sort: sortObj,
    });

    const totalResults = await vehicleRepository.count(filters);
    const totalPages = Math.ceil(totalResults / limitNum);
    const hasNextPage = pageNum < totalPages;
    const hasPrevPage = pageNum > 1;

    return {
      vehicles,
      pagination: {
        currentPage: pageNum,
        limit: limitNum,
        totalPages,
        totalResults,
        hasNextPage,
        hasPrevPage,
      },
    };
  }

  /**
   * Search vehicles with filters.
   * @param {Object} queryParams - The query parameters.
   * @returns {Promise<Object>} Object containing vehicles array and pagination metadata.
   */
  async searchVehicles(queryParams) {
    return await this.queryVehicles(queryParams);
  }

  /**
   * Updates an existing vehicle.
   * @param {string} id - The vehicle ID.
   * @param {Object} updateData - The update payload.
   * @returns {Promise<Object>} The updated vehicle document.
   */
  async updateVehicle(id, updateData) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('Invalid vehicle ID format');
      error.code = 'INVALID_ID_FORMAT';
      throw error;
    }

    const vehicle = await vehicleRepository.findById(id);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.code = 'NOT_FOUND';
      throw error;
    }

    if (updateData.vin) {
      const existingVehicle = await vehicleRepository.findByVin(updateData.vin);
      if (existingVehicle && existingVehicle._id.toString() !== id) {
        const error = new Error('VIN is already registered');
        error.code = 'DUPLICATE_VIN';
        throw error;
      }
    }

    const updatedVehicle = await vehicleRepository.update(id, updateData);
    return updatedVehicle;
  }

  /**
   * Deletes a vehicle by ID.
   * @param {string} id - The vehicle ID.
   * @returns {Promise<void>} Resolves when delete is complete.
   */
  async deleteVehicle(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('Invalid vehicle ID format');
      error.code = 'INVALID_ID_FORMAT';
      throw error;
    }

    const vehicle = await vehicleRepository.findById(id);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.code = 'NOT_FOUND';
      throw error;
    }

    await vehicleRepository.delete(id);
  }

  /**
   * Purchases a vehicle by ID.
   * @param {string} id - The vehicle ID.
   * @returns {Promise<Object>} The updated vehicle document.
   */
  async purchaseVehicle(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('Invalid vehicle ID format');
      error.code = 'INVALID_ID_FORMAT';
      throw error;
    }

    const vehicle = await vehicleRepository.findById(id);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.code = 'NOT_FOUND';
      throw error;
    }

    if (!vehicle.quantity || vehicle.quantity <= 0) {
      const error = new Error('Vehicle is out of stock.');
      error.code = 'OUT_OF_STOCK';
      throw error;
    }

    const updatedVehicle = await vehicleRepository.decrementQuantity(id);
    if (!updatedVehicle) {
      const error = new Error('Vehicle is out of stock.');
      error.code = 'OUT_OF_STOCK';
      throw error;
    }

    return updatedVehicle;
  }

  /**
   * Restocks a vehicle by ID.
   * @param {string} id - The vehicle ID.
   * @param {number} quantity - The quantity to add.
   * @returns {Promise<Object>} The updated vehicle document.
   */
  async restockVehicle(id, quantity) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('Invalid vehicle ID format');
      error.code = 'INVALID_ID_FORMAT';
      throw error;
    }

    const vehicle = await vehicleRepository.findById(id);
    if (!vehicle) {
      const error = new Error('Vehicle not found');
      error.code = 'NOT_FOUND';
      throw error;
    }

    const updatedVehicle = await vehicleRepository.incrementQuantity(id, quantity);
    return updatedVehicle;
  }
}

module.exports = new VehicleService();
