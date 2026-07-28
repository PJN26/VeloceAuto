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

    // Link the admin user to the first dealership (Downtown Detroit)
    admin.dealershipId = seededDealerships[0]._id;
    await admin.save();
    // eslint-disable-next-line no-console
    console.log('Assigned seeded dealership to admin user successfully!');

    // 2. Clear existing vehicles
    await Vehicle.deleteMany({});
    // eslint-disable-next-line no-console
    console.log('Cleared existing vehicles.');

    // Seeding vehicles
    const dummyVehicles = [
      // ====================================================
      // 1. Porsche 911 GT3 RS (Sports Car, $223,800)
      // ====================================================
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
        quantity: 0, // Out of stock
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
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
        quantity: 2,
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },
      {
        make: 'Audi',
        model: 'R8 V10 Performance',
        category: 'Sports Car',
        year: 2022,
        vin: 'WAU8V10AUDIR80001',
        color: 'Kemora Gray',
        price: 196000, // within ±20%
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

      // ====================================================
      // 2. Land Rover Range Rover Sport (SUV, $105,000)
      // ====================================================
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
        quantity: 0, // Out of stock
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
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
      {
        make: 'Audi',
        model: 'Q8 S-line',
        category: 'SUV',
        year: 2023,
        vin: 'WAUQ8SUV2023SLINE',
        color: 'Glacier White',
        price: 94000, // within ±20%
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

      // ====================================================
      // 3. Tesla Model S Plaid (Sedan, $89,990)
      // ====================================================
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
        quantity: 3, // In stock
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
      {
        make: 'Tesla',
        model: 'Model S Plaid',
        category: 'Sedan',
        year: 2024,
        vin: 'TSLASPLAID2024CLOSE',
        color: 'Red Multi-Coat',
        price: 91000,
        mileage: 200,
        fuelType: 'Electric',
        transmission: 'Automatic',
        bodyType: 'Sedan',
        status: 'available',
        description: 'Tesla Model S Plaid at Dearborn dealership.',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop',
        quantity: 1,
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },
      {
        make: 'Lucid',
        model: 'Air Touring',
        category: 'Sedan',
        year: 2023,
        vin: 'LUCIDAIRTOURING001',
        color: 'Stellar White',
        price: 82000, // within ±20%
        mileage: 400,
        fuelType: 'Electric',
        transmission: 'Automatic',
        bodyType: 'Sedan',
        status: 'available',
        description: 'Sleek luxury EV sedan with incredible legroom, high range and premium glass canopy interior.',
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&auto=format&fit=crop',
        quantity: 2,
        createdBy: admin._id,
        dealership: seededDealerships[2]._id, // Ann Arbor
      },

      // ====================================================
      // 4. Ford Mustang Shelby GT500 (Muscle Car, $79,400)
      // ====================================================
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
        quantity: 1, // In stock (1 purchase away from recommendation)
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
      {
        make: 'Ford',
        model: 'Mustang Shelby GT500',
        category: 'Muscle Car',
        year: 2022,
        vin: '1FAShelbyGT500M22CLOSE',
        color: 'Shadow Black',
        price: 81000,
        mileage: 950,
        fuelType: 'Gasoline',
        transmission: 'Dual-Clutch Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'Shelby GT500 at Dearborn dealership.',
        image: 'https://hips.hearstapps.com/hmg-prod/images/2026-mustang-fx-package-08-6843458fa0215.jpg?crop=0.681xw:0.575xh;0.140xw,0.275xh&resize=1200:*',
        quantity: 2,
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },
      {
        make: 'Dodge',
        model: 'Challenger SRT Hellcat',
        category: 'Muscle Car',
        year: 2023,
        vin: '2C3CDZF9DODGEHCAT1',
        color: 'Plum Crazy',
        price: 74000, // within ±20%
        mileage: 50,
        fuelType: 'Gasoline',
        transmission: 'Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'Supercharged 6.2L HEMI V8 engine pushing out 717 horsepower. Ultimate straight-line speed champion.',
        image: 'https://hips.hearstapps.com/hmg-prod/images/2019-dodge-challenger-srt-hellcat-redeye-comparison-104-1581425446.jpg?crop=0.658xw:0.555xh;0.0896xw,0.293xh&resize=1200:*',
        quantity: 1,
        createdBy: admin._id,
        dealership: seededDealerships[2]._id, // Ann Arbor
      },

      // ====================================================
      // 5. BMW M4 Competition (Coupe, $86,300)
      // ====================================================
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
        quantity: 0, // Out of stock
        createdBy: admin._id,
        dealership: seededDealerships[0]._id, // Detroit
      },
      {
        make: 'BMW',
        model: 'M4 Competition',
        category: 'Coupe',
        year: 2024,
        vin: 'WBA53AZ024BMWM4CPCLOSE',
        color: 'Alpine White',
        price: 87500,
        mileage: 10,
        fuelType: 'Gasoline',
        transmission: '8-Speed Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'BMW M4 Competition at Dearborn dealership.',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop',
        quantity: 2,
        createdBy: admin._id,
        dealership: seededDealerships[1]._id, // Dearborn
      },
      {
        make: 'Mercedes-Benz',
        model: 'AMG C63 S Coupe',
        category: 'Coupe',
        year: 2023,
        vin: '55AMGCOUPEMERC63SC',
        color: 'Graphite Grey Magno',
        price: 81000, // within ±20%
        mileage: 3000,
        fuelType: 'Gasoline',
        transmission: '9-speed Automatic',
        bodyType: 'Coupe',
        status: 'available',
        description: 'Handcrafted AMG 4.0L V8 Biturbo engine delivering 503 hp. Elegant styling and aggressive muscle sound.',
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop',
        quantity: 3,
        createdBy: admin._id,
        dealership: seededDealerships[2]._id, // Ann Arbor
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
