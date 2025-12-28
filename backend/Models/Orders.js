const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.Mixed },
  name: { type: String },
  quantity: { type: Number, min: 1 },
  price: { type: Number, min: 0 }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: false },
  items: { type: [OrderItemSchema] },
  total: { type: Number, min: 0 },
  status: { type: String, enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  shippingAddress: { type: String },
  clientName: { type: String },
  clientEmail: { type: String },
  clientPhone: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
