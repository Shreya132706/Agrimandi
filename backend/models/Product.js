const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    seller_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: { type: String, maxlength: 1000 },
    category: {
      type: String,
      required: true,
      enum: [
        'vegetables',
        'fruits',
        'grains',
        'pulses',
        'spices',
        'dairy',
        'oilseeds',
        'sugarcane',
        'cotton',
        'other',
      ],
    },
    subCategory: { type: String },
    images: [{ type: String }],

    // Pricing
    pricePerUnit: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    unit: {
      type: String,
      required: true,
      enum: ['kg', 'quintal', 'tonne', 'litre', 'dozen', 'piece', 'bag'],
      default: 'kg',
    },
    minimumOrderQuantity: { type: Number, default: 1 },

    // Stock
    stockQuantity: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
    },
    stockUnit: { type: String, default: 'kg' },

    // Location
    location: {
      state: { type: String, required: true },
      district: { type: String, required: true },
      village: { type: String },
      pincode: { type: String },
    },

    // Quality & Harvest
    quality: {
      type: String,
      enum: ['A', 'B', 'C', 'organic'],
      default: 'A',
    },
    harvestDate: { type: Date },
    expiryDate: { type: Date },
    isOrganic: { type: Boolean, default: false },

    // Status
    status: {
      type: String,
      enum: ['active', 'sold_out', 'inactive', 'pending_review'],
      default: 'active',
    },
    isFeatured: { type: Boolean, default: false },

    // Stats
    views: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalRatings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Text index for search
ProductSchema.index({ name: 'text', description: 'text', category: 'text' });
ProductSchema.index({ 'location.state': 1, 'location.district': 1 });
ProductSchema.index({ category: 1, status: 1 });

ProductSchema.pre('validate', function (next) {
  if (!this.seller_id && this.farmer) this.seller_id = this.farmer;
  if (!this.farmer && this.seller_id) this.farmer = this.seller_id;
  next();
});

module.exports = mongoose.model('Product', ProductSchema);
