import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, default: '', maxlength: 2000 },
  price: { type: Number, required: true, min: 0.01 },
  category: { type: String, required: true, trim: true },
  imageUrl: { type: String, default: '' },
  active: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model('Product', productSchema);
