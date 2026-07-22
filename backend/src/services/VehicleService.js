const vehicleRepository = require('../repositories/VehicleRepository');

class VehicleService {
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
}

module.exports = new VehicleService();
