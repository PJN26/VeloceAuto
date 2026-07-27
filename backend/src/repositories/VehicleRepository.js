const Vehicle = require('../models/Vehicle');

class VehicleRepository {
  async create(vehicleData) {
    const vehicle = new Vehicle(vehicleData);
    return await vehicle.save();
  }

  async findByVin(vin) {
    return await Vehicle.findOne({ vin });
  }

  async findById(id) {
    return await Vehicle.findById(id)
      .populate('createdBy', 'name email role')
      .populate('dealership');
  }

  async find(filters = {}, options = {}) {
    const { skip = 0, limit = 10, sort = { createdAt: -1 } } = options;
    return await Vehicle.find(filters)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .populate('createdBy', 'name email role')
      .populate('dealership');
  }

  async count(filters = {}) {
    return await Vehicle.countDocuments(filters);
  }

  async update(id, updateData) {
    return await Vehicle.findByIdAndUpdate(id, updateData, {
      returnDocument: 'after',
      runValidators: true,
    })
      .populate('createdBy', 'name email role')
      .populate('dealership');
  }

  async decrementQuantity(id) {
    return await Vehicle.findOneAndUpdate(
      { _id: id, quantity: { $gt: 0 } },
      { $inc: { quantity: -1 } },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    )
      .populate('createdBy', 'name email role')
      .populate('dealership');
  }

  async incrementQuantity(id, quantity) {
    return await Vehicle.findByIdAndUpdate(
      id,
      { $inc: { quantity } },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    )
      .populate('createdBy', 'name email role')
      .populate('dealership');
  }

  async delete(id) {
    return await Vehicle.findByIdAndDelete(id);
  }

  async findSameVehicles(make, model, currentDealershipId) {
    const filters = {
      make,
      model,
      quantity: { $gt: 0 },
    };
    if (currentDealershipId) {
      filters.dealership = { $ne: currentDealershipId };
    }
    return await this.find(filters, { limit: 100 });
  }

  async findSimilarVehicles(category, minPrice, maxPrice, currentDealershipId) {
    const filters = {
      category,
      quantity: { $gt: 0 },
      price: { $gte: minPrice, $lte: maxPrice },
    };
    if (currentDealershipId) {
      filters.dealership = { $ne: currentDealershipId };
    }
    return await this.find(filters, { limit: 100 });
  }
}

module.exports = new VehicleRepository();
