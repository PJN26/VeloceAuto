const mongoose = require('mongoose');
const vehicleRepository = require('../repositories/VehicleRepository');
const userRepository = require('../repositories/UserRepository');
const { uploadToCloudinary } = require('../utils/cloudinary');
const { calculateHaversineDistance } = require('../utils/geo');

class VehicleService {
  /**
   * Creates a new vehicle in the system.
   * @param {Object} vehicleData - The vehicle data.
   * @param {string} userId - The user ID of the creator.
   * @returns {Promise<Object>} The created vehicle document.
   */
  async createVehicle(vehicleData, file, userId) {
    const { vin } = vehicleData;

    // Retrieve authenticated user to fetch associated dealershipId
    const user = await userRepository.findById(userId);
    if (!user || !user.dealershipId) {
      const error = new Error('Admin user has no associated dealership');
      error.code = 'NO_ASSOCIATED_DEALERSHIP';
      throw error;
    }

    const existingVehicle = await vehicleRepository.findByVin(vin);
    if (existingVehicle) {
      const error = new Error('VIN is already registered');
      error.code = 'DUPLICATE_VIN';
      throw error;
    }

    let imageUrl = '';
    if (file) {
      const result = await uploadToCloudinary(file.buffer);
      imageUrl = result.secure_url;
    }

    // Ignore dealership fields from request payload and enforce the admin's dealershipId
    const sanitizedVehicleData = {
      ...vehicleData,
      dealership: user.dealershipId,
    };
    delete sanitizedVehicleData.dealershipId;

    const vehicle = await vehicleRepository.create({
      ...sanitizedVehicleData,
      image: imageUrl,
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
  async updateVehicle(id, updateData, file) {
    await this.getVehicleById(id);

    if (updateData.vin) {
      const existingVehicle = await vehicleRepository.findByVin(updateData.vin);
      if (existingVehicle && existingVehicle._id.toString() !== id) {
        const error = new Error('VIN is already registered');
        error.code = 'DUPLICATE_VIN';
        throw error;
      }
    }

    if (file) {
      const result = await uploadToCloudinary(file.buffer);
      updateData.image = result.secure_url;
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
    await this.getVehicleById(id);
    await vehicleRepository.delete(id);
  }

  /**
   * Purchases a vehicle by ID.
   * @param {string} id - The vehicle ID.
   * @returns {Promise<Object>} The updated vehicle document.
   */
  async purchaseVehicle(id) {
    await this.getVehicleById(id);

    //Dont implement this only for interview purpose

    // const currentHour = new Date(Date.now()).getHours();

    // if (currentHour >= 22) {
    //   const error = new Error("Store is closed");
    //   error.code = "STORE_CLOSED";
    //   error.statusCode = 400;
    // }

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
    await this.getVehicleById(id);
    const updatedVehicle = await vehicleRepository.incrementQuantity(id, quantity);
    return updatedVehicle;
  }

  /**
   * Get nearby recommendations for an out-of-stock vehicle.
   * @param {string} id - The vehicle ID.
   * @returns {Promise<Object>} Recommendations payload.
   */
  async getNearbyRecommendations(id) {
    const vehicle = await this.getVehicleById(id);

    if (vehicle.quantity > 0) {
      return {
        sameCars: [],
        similarCars: [],
      };
    }

    const currentDealershipId = vehicle.dealership ? vehicle.dealership._id.toString() : null;

    const sameCandidates = await vehicleRepository.findSameVehicles(
      vehicle.make,
      vehicle.model,
      currentDealershipId ? vehicle.dealership._id : null
    );

    const minPrice = vehicle.price * 0.8;
    const maxPrice = vehicle.price * 1.2;
    const similarCandidates = await vehicleRepository.findSimilarVehicles(
      vehicle.category,
      minPrice,
      maxPrice,
      currentDealershipId ? vehicle.dealership._id : null
    );

    const sameIds = new Set(sameCandidates.map((c) => c._id.toString()));
    const filteredSimilarCandidates = similarCandidates.filter((c) => !sameIds.has(c._id.toString()));

    const formatRecommendation = (recVehicle) => {
      let distance = 0;
      if (vehicle.dealership && recVehicle.dealership) {
        distance = calculateHaversineDistance(
          vehicle.dealership.latitude,
          vehicle.dealership.longitude,
          recVehicle.dealership.latitude,
          recVehicle.dealership.longitude
        );
      }
      return {
        vehicle: {
          _id: recVehicle._id,
          make: recVehicle.make,
          model: recVehicle.model,
          category: recVehicle.category,
          year: recVehicle.year,
          vin: recVehicle.vin,
          color: recVehicle.color,
          price: recVehicle.price,
          mileage: recVehicle.mileage,
          fuelType: recVehicle.fuelType,
          transmission: recVehicle.transmission,
          bodyType: recVehicle.bodyType,
          status: recVehicle.status,
          description: recVehicle.description,
          image: recVehicle.image,
          images: recVehicle.images,
          quantity: recVehicle.quantity,
          createdAt: recVehicle.createdAt,
          updatedAt: recVehicle.updatedAt,
        },
        dealership: recVehicle.dealership
          ? {
              _id: recVehicle.dealership._id,
              name: recVehicle.dealership.name,
              address: recVehicle.dealership.address,
              city: recVehicle.dealership.city,
              state: recVehicle.dealership.state,
              country: recVehicle.dealership.country,
              phone: recVehicle.dealership.phone,
              email: recVehicle.dealership.email,
              latitude: recVehicle.dealership.latitude,
              longitude: recVehicle.dealership.longitude,
            }
          : null,
        distance,
      };
    };

    const sameCars = sameCandidates.map(formatRecommendation);
    const similarCars = filteredSimilarCandidates.map(formatRecommendation);

    sameCars.sort((a, b) => a.distance - b.distance);
    similarCars.sort((a, b) => a.distance - b.distance);

    return {
      sameCars,
      similarCars,
    };
  }
}

module.exports = new VehicleService();
