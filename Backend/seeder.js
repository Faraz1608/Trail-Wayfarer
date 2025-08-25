import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { internationalPackages, domesticPackages, testimonials } from './src/data/mockData.js';
import Package from './src/models/packageModel.js';
import Testimonial from './src/models/testimonialModel.js';
import connectDB from './src/config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Package.deleteMany();
    await Testimonial.deleteMany();

    const allPackages = [
      ...internationalPackages.map(p => ({ ...p, type: 'international' })),
      ...domesticPackages.map(p => ({ ...p, type: 'domestic' }))
    ];

    await Package.insertMany(allPackages);
    await Testimonial.insertMany(testimonials);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();