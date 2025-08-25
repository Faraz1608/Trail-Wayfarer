import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  type: { type: String, required: true, enum: ['international', 'domestic'] }
});

const Package = mongoose.model('Package', packageSchema);

export default Package;