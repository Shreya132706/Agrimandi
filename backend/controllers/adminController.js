const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboard = async (req, res, next) => {
  try {
    const [totalUsers, totalSellers, totalCustomers, pendingSellers, totalProducts, totalOrders, recentOrders] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: 'seller' }),
        User.countDocuments({ role: 'customer' }),
        User.countDocuments({ role: 'seller', seller_status: 'pending' }),
        Product.countDocuments({ status: 'active' }),
        Order.countDocuments(),
        Order.find().sort({ createdAt: -1 }).limit(5).populate('buyer', 'name'),
      ]);

    const revenue = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalSellers,
        totalCustomers,
        pendingSellers,
        totalProducts,
        totalOrders,
        totalRevenue: revenue[0]?.total || 0,
        recentOrders,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
  try {
    const { role, seller_status, page = 1, limit = 20, search } = req.query;
    const query = {};
    if (role) query.role = role === 'farmer' ? 'seller' : role === 'buyer' ? 'customer' : role;
    if (seller_status) query.seller_status = seller_status;
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];

    const users = await User.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments(query);

    res.status(200).json({ success: true, total, users });
  } catch (err) {
    next(err);
  }
};

// @desc    Verify / deactivate user
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
  try {
    const { isVerified, isActive, seller_status, role } = req.body;
    const updates = { isVerified, isActive, seller_status };
    if (role) updates.role = role === 'farmer' ? 'seller' : role === 'buyer' ? 'customer' : role;
    Object.keys(updates).forEach((k) => updates[k] === undefined && delete updates[k]);
    const user = await User.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @desc    Feature/unfeature a product
// @route   PUT /api/admin/products/:id/feature
// @access  Private/Admin
exports.featureProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isFeatured: req.body.isFeatured },
      { new: true }
    );
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.status(200).json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

// @desc    Approve/reject seller
// @route   PUT /api/admin/sellers/:id/status
// @access  Private/Admin
exports.updateSellerStatus = async (req, res, next) => {
  try {
    const { seller_status } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(seller_status)) {
      return res.status(400).json({ success: false, message: 'Invalid seller status' });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    if (user.role !== 'seller') {
      return res.status(400).json({ success: false, message: 'User is not a seller' });
    }
    user.seller_status = seller_status;
    await user.save();
    res.status(200).json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    await user.deleteOne();
    res.status(200).json({ success: true, message: 'User deleted' });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete product
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    await product.deleteOne();
    res.status(200).json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all orders (admin)
// @route   GET /api/admin/orders
// @access  Private/Admin
exports.getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;

    const orders = await Order.find(query)
      .populate('buyer', 'name phone email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Order.countDocuments(query);

    res.status(200).json({ success: true, total, orders });
  } catch (err) {
    next(err);
  }
};
