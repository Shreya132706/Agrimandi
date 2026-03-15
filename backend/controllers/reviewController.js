const Review = require('../models/Review');
const Product = require('../models/Product');
const User = require('../models/User');
const Order = require('../models/Order');

const recalcRating = async (model, id, field) => {
  const reviews = await Review.find({ [field]: id });
  if (reviews.length === 0) return;
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  await model.findByIdAndUpdate(id, { rating: avg.toFixed(1), totalRatings: reviews.length });
};

// @desc    Add review
// @route   POST /api/reviews
// @access  Private/Buyer
exports.addReview = async (req, res, next) => {
  try {
    const { productId, farmerId, orderId, rating, comment, type } = req.body;

    // Check order belongs to user and is delivered
    const order = await Order.findById(orderId);
    if (!order || order.buyer.toString() !== req.user.id)
      return res.status(403).json({ success: false, message: 'Invalid order' });
    if (order.status !== 'delivered')
      return res.status(400).json({ success: false, message: 'Can only review delivered orders' });

    const review = await Review.create({
      reviewer: req.user.id,
      product: productId,
      farmer: farmerId,
      order: orderId,
      rating,
      comment,
      type,
    });

    // Update ratings
    if (type === 'product') await recalcRating(Product, productId, 'product');
    if (type === 'farmer') await recalcRating(User, farmerId, 'farmer');

    res.status(201).json({ success: true, review });
  } catch (err) {
    next(err);
  }
};

// @desc    Get product reviews
// @route   GET /api/reviews/product/:productId
// @access  Public
exports.getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId, type: 'product' })
      .populate('reviewer', 'name profileImage')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: reviews.length, reviews });
  } catch (err) {
    next(err);
  }
};

// @desc    Get farmer reviews
// @route   GET /api/reviews/farmer/:farmerId
// @access  Public
exports.getFarmerReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ farmer: req.params.farmerId, type: 'farmer' })
      .populate('reviewer', 'name profileImage')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: reviews.length, reviews });
  } catch (err) {
    next(err);
  }
};
