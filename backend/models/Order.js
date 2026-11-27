const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productName: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  unit: { type: String, required: true },
  pricePerUnit: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
});

const OrderSchema = new mongoose.Schema(
  {
    customer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    orderNumber: {
      type: String,
      unique: true,
    },
    items: [OrderItemSchema],
    products: [OrderItemSchema],

    // Pricing Breakdown
    subtotal: { type: Number, required: true },
    transportCharge: { type: Number, default: 0 },
    platformFee: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    total: { type: Number },

    // Delivery
    deliveryAddress: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    deliveryType: {
      type: String,
      enum: ['home_delivery', 'self_pickup', 'mandi_pickup'],
      default: 'home_delivery',
    },
    expectedDeliveryDate: { type: Date },
    deliveredAt: { type: Date },

    // Status
    status: {
      type: String,
      enum: [
        'pending',
        'confirmed',
        'processing',
        'dispatched',
        'delivered',
        'cancelled',
        'refunded',
      ],
      default: 'pending',
    },
    cancelReason: { type: String },

    // Payment
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    paymentMethod: {
      type: String,
      enum: ['cod', 'upi', 'netbanking', 'card', 'wallet'],
    },
    paymentId: { type: String },

    notes: { type: String },
    statusHistory: [
      {
        status: { type: String },
        changedAt: { type: Date, default: Date.now },
        note: { type: String },
      },
    ],
  },
  { timestamps: true }
);

// Auto-generate order number before saving
OrderSchema.pre('save', async function (next) {
  if (!this.customer_id && this.buyer) this.customer_id = this.buyer;
  if (!this.buyer && this.customer_id) this.buyer = this.customer_id;
  if ((!this.products || this.products.length === 0) && this.items?.length) this.products = this.items;
  if (!this.total && this.totalAmount) this.total = this.totalAmount;
  if (!this.orderNumber) {
    const date = new Date();
    const prefix = `AM${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}`;
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `${prefix}${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Order', OrderSchema);
