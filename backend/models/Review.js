const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema(
  {
    reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, maxlength: 500 },
    type: { type: String, enum: ['product', 'farmer'], required: true },
  },
  { timestamps: true }
);

// One review per order per type
ReviewSchema.index({ reviewer: 1, order: 1, type: 1 }, { unique: true });

module.exports = mongoose.model('Review', ReviewSchema);
