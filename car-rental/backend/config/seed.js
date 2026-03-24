const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const User = require('../models/User');
const Car = require('../models/Car');

const cars = [
  { name: 'Toyota Camry', brand: 'Toyota', model: 'Camry', year: 2023, category: 'Sedan', pricePerDay: 45, seats: 5, transmission: 'Automatic', fuel: 'Petrol', mileage: 12000, description: 'Comfortable and reliable sedan perfect for city driving.', available: true, features: ['AC', 'Bluetooth', 'GPS', 'Backup Camera'] },
  { name: 'Honda CR-V', brand: 'Honda', model: 'CR-V', year: 2023, category: 'SUV', pricePerDay: 65, seats: 5, transmission: 'Automatic', fuel: 'Petrol', mileage: 8000, description: 'Spacious SUV with excellent safety ratings.', available: true, features: ['AC', 'Bluetooth', 'GPS', 'Sunroof', 'AWD'] },
  { name: 'BMW 3 Series', brand: 'BMW', model: '3 Series', year: 2022, category: 'Luxury', pricePerDay: 120, seats: 5, transmission: 'Automatic', fuel: 'Petrol', mileage: 15000, description: 'Premium luxury sedan with sport performance.', available: true, features: ['AC', 'Bluetooth', 'GPS', 'Leather Seats', 'Heated Seats', 'Sunroof'] },
  { name: 'Ford Mustang', brand: 'Ford', model: 'Mustang', year: 2023, category: 'Sports', pricePerDay: 95, seats: 4, transmission: 'Manual', fuel: 'Petrol', mileage: 5000, description: 'Iconic American muscle car for an unforgettable ride.', available: true, features: ['AC', 'Bluetooth', 'Premium Audio', 'Sport Mode'] },
  { name: 'Toyota Sienna', brand: 'Toyota', model: 'Sienna', year: 2022, category: 'Van', pricePerDay: 75, seats: 8, transmission: 'Automatic', fuel: 'Hybrid', mileage: 20000, description: 'Perfect family van with hybrid efficiency.', available: true, features: ['AC', 'Bluetooth', 'GPS', 'Sliding Doors', 'Entertainment System'] },
  { name: 'Hyundai Elantra', brand: 'Hyundai', model: 'Elantra', year: 2023, category: 'Economy', pricePerDay: 35, seats: 5, transmission: 'Automatic', fuel: 'Petrol', mileage: 9000, description: 'Affordable and fuel-efficient economy car.', available: true, features: ['AC', 'Bluetooth', 'USB Ports'] },
  { name: 'Tesla Model 3', brand: 'Tesla', model: 'Model 3', year: 2023, category: 'Sedan', pricePerDay: 110, seats: 5, transmission: 'Automatic', fuel: 'Electric', mileage: 3000, description: 'All-electric sedan with autopilot capability.', available: true, features: ['AC', 'Autopilot', 'Supercharging', 'Large Touchscreen', 'Over-the-air Updates'] },
  { name: 'Jeep Wrangler', brand: 'Jeep', model: 'Wrangler', year: 2022, category: 'SUV', pricePerDay: 85, seats: 5, transmission: 'Manual', fuel: 'Petrol', mileage: 18000, description: 'Off-road capable SUV for adventure seekers.', available: true, features: ['AC', 'Bluetooth', '4WD', 'Removable Top', 'Tow Package'] },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await User.deleteMany();
  await Car.deleteMany();

  const hashedPass = await bcrypt.hash('admin123', 12);
  await User.create({
    name: 'Admin User',
    email: 'admin@carrental.com',
    password: hashedPass,
    role: 'admin',
    phone: '555-0100',
    address: '123 Admin Street',
  });

  await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: hashedPass,
    role: 'user',
    phone: '555-0101',
    address: '456 Main St',
  });

  await Car.insertMany(cars);

  console.log('✅ Seed data inserted!');
  console.log('Admin: admin@carrental.com / admin123');
  console.log('User:  john@example.com / admin123');
  process.exit(0);
};

seed().catch((err) => { console.error(err); process.exit(1); });
