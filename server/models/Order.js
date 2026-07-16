const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  productId:  { type: String, required: true },
  slug:       String,
  name:       { type: String, required: true },
  image:      String,
  price:      { type: Number, required: true },
  quantity:   { type: Number, required: true, min: 1 },
  shade:      String,
  size:       String,
});

const ShippingSchema = new mongoose.Schema({
  name:    String,
  email:   String,
  phone:   String,
  address: String,
  city:    String,
  state:   String,
  pincode: String,
});

const OrderSchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  items:    [OrderItemSchema],
  shipping: ShippingSchema,
  subtotal: { type: Number, required: true },
  shippingCost: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  total:    { type: Number, required: true },
  status:   {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'],
    default: 'pending',
    index: true,
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending',
  },
  paymentMethod: { type: String },
  razorpayOrderId:   String,
  razorpayPaymentId: String,
  trackingNumber: String,
  notes: String,
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
