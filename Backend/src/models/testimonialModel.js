import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  review: { type: String, required: true },
  rating: { type: Number, required: true },
  image: { type: String, required: true },
});

const Testimonial = mongoose.model('Testimonial', testimonialSchema);

export default Testimonial;