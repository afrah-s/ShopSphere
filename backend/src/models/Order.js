import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  address: { type: String, required: true, trim: true },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName: { type: String, required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
  }],
  total: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['PLACED','PROCESSING','SHIPPED','DELIVERED','CANCELLED'], default: 'PLACED' }
}, { timestamps: true });
export default mongoose.model('Order', orderSchema);
