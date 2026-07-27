const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Dealership = require('../models/Dealership');
const connectDB = require('../config/db');
require('dotenv').config();

const dummyVehicles = [
  {
    make: 'Tesla',
    model: 'Model S Plaid',
    category: 'Sedan',
    year: 2024,
    vin: 'TSLASPLAID2024S1',
    color: 'Solid Black',
    price: 89990,
    mileage: 15,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    status: 'available',
    description: 'Ultra-high performance electric sedan with tri-motor AWD, generating 1,020 horsepower. 0-60 mph in 1.99s.',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop',
    quantity: 3,
  },
  {
    make: 'Porsche',
    model: '911 GT3 RS',
    category: 'Sports Car',
    year: 2023,
    vin: 'WP0GT3RS911GT3RS7',
    color: 'Signal Green',
    price: 223800,
    mileage: 210,
    fuelType: 'Gasoline',
    transmission: 'PDK Automatic',
    bodyType: 'Coupe',
    status: 'available',
    description: 'Track-focused aerodynamic performance sportscar. 4.0L naturally aspirated flat-six engine revving to 9,000 rpm.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop',
    quantity: 1,
  },
  {
    make: 'Land Rover',
    model: 'Range Rover Sport',
    category: 'SUV',
    year: 2024,
    vin: 'SALWRS2024SUVROVR',
    color: 'Eiger Gray',
    price: 105000,
    mileage: 45,
    fuelType: 'Mild Hybrid',
    transmission: 'Automatic',
    bodyType: 'SUV',
    status: 'available',
    description: 'Dynamic luxury SUV with premium leather seats, Meridian surround sound, and adaptive off-road air suspension.',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?w=800&auto=format&fit=crop',
    quantity: 5,
  },
  {
    make: 'Ford',
    model: 'Mustang Shelby GT500',
    category: 'Muscle Car',
    year: 2022,
    vin: '1FAShelbyGT500M22',
    color: 'Rapid Red',
    price: 79400,
    mileage: 1800,
    fuelType: 'Gasoline',
    transmission: 'Dual-Clutch Automatic',
    bodyType: 'Coupe',
    status: 'available',
    description: 'Supercharged 5.2L V8 engine producing 760 horsepower. A legendary modern muscle car with track handling packages.',
    image: 'https://hips.hearstapps.com/hmg-prod/images/2026-mustang-fx-package-08-6843458fa0215.jpg?crop=0.681xw:0.575xh;0.140xw,0.275xh&resize=1200:*',
    quantity: 2,
  },
  {
    make: 'BMW',
    model: 'M4 Competition',
    category: 'Coupe',
    year: 2024,
    vin: 'WBA53AZ024BMWM4CP',
    color: 'Isle of Man Green',
    price: 86300,
    mileage: 50,
    fuelType: 'Gasoline',
    transmission: '8-Speed Automatic',
    bodyType: 'Coupe',
    status: 'available',
    description: 'Twin-turbo inline-six engine producing 503 horsepower. High performance luxury coupe with M xDrive AWD.',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop',
    quantity: 4,
  }
];

const seedVehicles = async () => {
  await connectDB();
  try {
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      // eslint-disable-next-line no-console
      console.error('Please seed an admin user first using "node src/scripts/seed-admin.js"');
      process.exit(1);
    }

    // Clear existing dealerships
    await Dealership.deleteMany({});
    // eslint-disable-next-line no-console
    console.log('Cleared existing dealerships.');

    // Seed dummy dealerships
    const dummyDealerships = [
      {
        name: 'Veloce Downtown Showroom',
        address: '100 Speed Blvd',
        city: 'Detroit',
        state: 'MI',
        country: 'USA',
        phone: '313-555-0100',
        email: 'downtown@veloce.com',
        latitude: 42.3314,
        longitude: -83.0458,
      },
      {
        name: 'Veloce Westside Outlet',
        address: '500 Galleria Parkway',
        city: 'Detroit',
        state: 'MI',
        country: 'USA',
        phone: '313-555-0200',
        email: 'westside@veloce.com',
        latitude: 42.3456,
        longitude: -83.1234,
      },
    ];

    const seededDealerships = await Dealership.insertMany(dummyDealerships);
    // eslint-disable-next-line no-console
    console.log('Seeded 2 dummy dealerships successfully!');

    // Clear existing vehicles to prevent duplication
    await Vehicle.deleteMany({});
    // eslint-disable-next-line no-console
    console.log('Cleared existing vehicles.');

    const vehiclesToInsert = dummyVehicles.map((v, index) => ({
      ...v,
      createdBy: admin._id,
      // Assign first 3 vehicles to Downtown, others to Westside
      dealership: index < 3 ? seededDealerships[0]._id : seededDealerships[1]._id,
    }));

    await Vehicle.insertMany(vehiclesToInsert);
    // eslint-disable-next-line no-console
    console.log('Seeded 5 dummy vehicles linked to dealerships successfully!');
    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error seeding vehicles:', error.message);
    process.exit(1);
  }
};

seedVehicles();
