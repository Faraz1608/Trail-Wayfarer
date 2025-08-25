import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Package from './models/packageModel.js'; // Import Package model
import Testimonial from './models/testimonialModel.js'; // Import Testimonial model
import uploadRouter from './routes/uploadRoutes.js';

dotenv.config({ path: './.env' });
connectDB();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

app.use(express.static('public'));

app.use('/api', uploadRouter);

// --- API ENDPOINTS (Now using MongoDB) ---

app.get('/api/international-packages', async (req, res) => {
  const packages = await Package.find({ type: 'international' });
  res.json(packages);
});

app.get('/api/domestic-packages', async (req, res) => {
  const packages = await Package.find({ type: 'domestic' });
  res.json(packages);
});

app.get('/api/testimonials', async (req, res) => {
  const testimonials = await Testimonial.find({});
  res.json(testimonials);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});