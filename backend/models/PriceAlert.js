const mongoose = require('mongoose');

const PriceAlertSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    cropName: { type: String, required: true },
    targetPrice: { type: Number, required: true },
    condition: { type: String, enum: ['below', 'above'], required: true },
    isActive: { type: Boolean, default: true },
    triggeredAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PriceAlert', PriceAlertSchema);
