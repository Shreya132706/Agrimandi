const Product = require('../models/Product');

// @desc    Get all products with filters, search, pagination
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res, next) => {
  try {
    const {
      search, category, state, district, quality, isOrganic,
      minPrice, maxPrice, sortBy, page = 1, limit = 12,
    } = req.query;

    const query = { status: 'active' };

    if (search) query.$text = { $search: search };
    if (category) query.category = category;
    if (state) query['location.state'] = new RegExp(state, 'i');
    if (district) query['location.district'] = new RegExp(district, 'i');
    if (quality) query.quality = quality;
    if (isOrganic !== undefined) query.isOrganic = isOrganic === 'true';
    if (minPrice || maxPrice) {
      query.pricePerUnit = {};
      if (minPrice) query.pricePerUnit.$gte = Number(minPrice);
      if (maxPrice) query.pricePerUnit.$lte = Number(maxPrice);
    }

    const sortOptions = {
      newest: { createdAt: -1 },
      price_asc: { pricePerUnit: 1 },
      price_desc: { pricePerUnit: -1 },
      popular: { views: -1 },
      rating: { rating: -1 },
    };
    const sort = sortOptions[sortBy] || { createdAt: -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate('farmer', 'name phone address.state farmDetails rating')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      products,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('farmer', 'name phone address farmDetails rating totalRatings isVerified');

    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    // Increment view count
    await Product.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });

    res.status(200).json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

// @desc    Create product (farmer only)
// @route   POST /api/products
// @access  Private/Farmer
exports.createProduct = async (req, res, next) => {
  try {
    req.body.seller_id = req.user.id;
    req.body.farmer = req.user.id;
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Farmer
exports.updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const ownerId = (product.seller_id || product.farmer)?.toString();
    if (ownerId !== req.user.id && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorized' });

    product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Farmer
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const ownerId = (product.seller_id || product.farmer)?.toString();
    if (ownerId !== req.user.id && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorized' });

    await product.deleteOne();
    res.status(200).json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};

// @desc    Get farmer's own products
// @route   GET /api/products/my-listings
// @access  Private/Farmer
exports.getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ seller_id: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: products.length, products });
  } catch (err) {
    next(err);
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isFeatured: true, status: 'active' })
      .populate('farmer', 'name address.state')
      .limit(8);
    res.status(200).json({ success: true, products });
  } catch (err) {
    next(err);
  }
};

// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
exports.getByCategory = async (req, res, next) => {
  try {
    const products = await Product.find({ category: req.params.category, status: 'active' })
      .populate('farmer', 'name address.state')
      .sort({ createdAt: -1 })
      .limit(20);
    res.status(200).json({ success: true, count: products.length, products });
  } catch (err) {
    next(err);
  }
};
