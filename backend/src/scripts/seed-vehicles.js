const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Dealership = require('../models/Dealership');
const connectDB = require('../config/db');
require('dotenv').config();

const seedVehicles = async () => {
  await connectDB();
  try {
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      // eslint-disable-next-line no-console
      console.error('Please seed an admin user first using "node src/scripts/seed-admin.js"');
      process.exit(1);
    }

    // 1. Clear existing dealerships
    await Dealership.deleteMany({});
    // eslint-disable-next-line no-console
    console.log('Cleared existing dealerships.');

    // Seed mock dealerships with diverse geolocations
    const dummyDealerships = [
      {
        name: 'Veloce Downtown Detroit Showroom',
        address: '100 Woodward Ave',
        city: 'Detroit',
        state: 'MI',
        country: 'USA',
        phone: '313-555-0100',
        email: 'downtown@veloce.com',
        latitude: 42.3314,
        longitude: -83.0458,
      },
      {
        name: 'Veloce Dearborn Showroom (Close)',
        address: '200 Michigan Ave',
        city: 'Dearborn',
        state: 'MI',
        country: 'USA',
        phone: '313-555-0200',
        email: 'dearborn@veloce.com',
        latitude: 42.3223,
        longitude: -83.1763,
      },
      {
        name: 'Veloce Ann Arbor Showroom (Far)',
        address: '300 State St',
        city: 'Ann Arbor',
        state: 'MI',
        country: 'USA',
        phone: '734-555-0300',
        email: 'annarbor@veloce.com',
        latitude: 42.2808,
        longitude: -83.743,
      },
    ];

    const seededDealerships = await Dealership.insertMany(dummyDealerships);
    // eslint-disable-next-line no-console
    console.log('Seeded 3 dummy dealerships successfully!');

    // 2. Clear existing vehicles
    await Vehicle.deleteMany({});
    // eslint-disable-next-line no-console
    console.log('Cleared existing vehicles.');

    // Seeding vehicles
    const dummyVehicles = [
      // ----------------------------------------------------
      // TARGET OUT-OF-STOCK VEHICLE 1: Porsche 911 GT3 RS
      // ----------------------------------------------------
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
        description: 'Track-focused aerodynamic performance sportscar. 4.0L naturally-aspirated flat-six engine revving to 9,000 rpm.',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop',
        quantity: 0, // SOLD OUT!
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
      // Alternate Same Vehicle 1: Dearborn (Close)
      {
        make: 'Porsche',
        model: '911 GT3 RS',
        category: 'Sports Car',
        year: 2023,
        vin: 'WP0GT3RS911CLOSE01',
        color: 'Racing Yellow',
        price: 225000,
        mileage: 120,
        fuelType: 'Gasoline',
        transmission: 'PDK Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'Track-focused aerodynamic performance sportscar. Located at Dearborn outlet.',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop',
        quantity: 2, // In stock
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },
      // Alternate Same Vehicle 2: Ann Arbor (Far)
      {
        make: 'Porsche',
        model: '911 GT3 RS',
        category: 'Sports Car',
        year: 2023,
        vin: 'WP0GT3RS911FAR0002',
        color: 'Guards Red',
        price: 221000,
        mileage: 430,
        fuelType: 'Gasoline',
        transmission: 'PDK Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'Track-focused aerodynamic performance sportscar. Located at Ann Arbor outlet.',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop',
        quantity: 1, // In stock
        createdBy: admin._id,
        dealership: seededDealerships[2]._id, // Ann Arbor
      },
      // Similar Vehicle 1: Audi R8 V10 (Dearborn - Close)
      {
        make: 'Audi',
        model: 'R8 V10 Performance',
        category: 'Sports Car',
        year: 2022,
        vin: 'WAU8V10AUDIR80001',
        color: 'Kemora Gray',
        price: 196000, // within ±20% of 223800
        mileage: 2500,
        fuelType: 'Gasoline',
        transmission: 'S-tronic Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'Stunning mid-engine supercar powered by a screaming 5.2-liter V10 engine sharing parts with Huracan.',
        image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&auto=format&fit=crop',
        quantity: 3,
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },
      // Similar Vehicle 2: Aston Martin Vantage (Ann Arbor - Far)
      {
        make: 'Aston Martin',
        model: 'Vantage F1 Edition',
        category: 'Sports Car',
        year: 2023,
        vin: 'SCFVTG2023F1EDITION',
        color: 'Aston Martin Racing Green',
        price: 182000, // within ±20% of 223800
        mileage: 800,
        fuelType: 'Gasoline',
        transmission: 'Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'A track-biased variant of the British sportscar celebrating Aston Martin\'s return to Formula 1.',
        image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&auto=format&fit=crop',
        quantity: 1,
        createdBy: admin._id,
        dealership: seededDealerships[2]._id, // Ann Arbor
      },

      // ----------------------------------------------------
      // TARGET OUT-OF-STOCK VEHICLE 2: Land Rover Range Rover
      // ----------------------------------------------------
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
        quantity: 0, // SOLD OUT!
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
      // Same Vehicle alternate: Dearborn (Close)
      {
        make: 'Land Rover',
        model: 'Range Rover Sport',
        category: 'SUV',
        year: 2024,
        vin: 'SALWRS2024SUVCLOSE',
        color: 'Santorini Black',
        price: 107000,
        mileage: 10,
        fuelType: 'Mild Hybrid',
        transmission: 'Automatic',
        bodyType: 'SUV',
        status: 'available',
        description: 'Dynamic luxury SUV available at Dearborn branch.',
        image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?w=800&auto=format&fit=crop',
        quantity: 2,
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },
      // Similar Vehicle: Audi Q8 SUV (Dearborn - Close)
      {
        make: 'Audi',
        model: 'Q8 S-line',
        category: 'SUV',
        year: 2023,
        vin: 'WAUQ8SUV2023SLINE',
        color: 'Glacier White',
        price: 94000, // within ±20% of 105000
        mileage: 1200,
        fuelType: 'Gasoline',
        transmission: 'Automatic',
        bodyType: 'SUV',
        status: 'available',
        description: 'Audi flagship crossover coupling SUV utility with sleek coupe profile styling.',
        image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&auto=format&fit=crop',
        quantity: 4,
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },

      // ----------------------------------------------------
      // IN-STOCK VEHICLE: Tesla Model S Plaid (Downtown Showroom)
      // ----------------------------------------------------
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
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop',
        quantity: 3, // In stock, no recommendation section will display
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
    ];

    await Vehicle.insertMany(dummyVehicles);
    // eslint-disable-next-line no-console
    console.log('Seeded vehicles with out-of-stock items and nearby alternatives successfully!');
    process.exit(0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error seeding vehicles:', error.message);
    process.exit(1);
  }
};

seedVehicles();
