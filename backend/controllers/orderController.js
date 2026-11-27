const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');

// @desc    Place a new order
// @route   POST /api/orders
// @access  Private/Buyer
exports.placeOrder = async (req, res, next) => {
  try {
    const { items, deliveryAddress, deliveryType, paymentMethod, notes } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: 'No items in order' });

    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ success: false, message: `Product ${item.product} not found` });
      if (product.status !== 'active') return res.status(400).json({ success: false, message: `${product.name} is not available` });
      if (product.stockQuantity < item.quantity)
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });

      const totalPrice = product.pricePerUnit * item.quantity;
      subtotal += totalPrice;

      orderItems.push({
        product: product._id,
        farmer: product.seller_id || product.farmer,
        productName: product.name,
        quantity: item.quantity,
        unit: product.unit,
        pricePerUnit: product.pricePerUnit,
        totalPrice,
      });

      // Deduct stock
      await Product.findByIdAndUpdate(product._id, { $inc: { stockQuantity: -item.quantity } });
    }

    const platformFee = Math.round(subtotal * 0.02); // 2% platform fee
    const transportCharge = subtotal > 5000 ? 0 : 150; // Free delivery above ₹5000
    const totalAmount = subtotal + platformFee + transportCharge;

    const order = await Order.create({
      customer_id: req.user.id,
      buyer: req.user.id,
      items: orderItems,
      products: orderItems,
      subtotal,
      platformFee,
      transportCharge,
      totalAmount,
      total: totalAmount,
      deliveryAddress,
      deliveryType,
      paymentMethod,
      notes,
      statusHistory: [{ status: 'pending', note: 'Order placed' }],
    });

    // Clear cart after ordering
    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] });

    const populatedOrder = await Order.findById(order._id).populate('items.product', 'name images');
    res.status(201).json({ success: true, order: populatedOrder });
  } catch (err) {
    next(err);
  }
};

// @desc    Get buyer's orders
// @route   GET /api/orders/my-orders
// @access  Private/Buyer
exports.getMyOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = { buyer: req.user.id };
    if (status) query.status = status;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .populate('items.product', 'name images')
      .populate('items.farmer', 'name phone')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({ success: true, total, orders });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('buyer', 'name email phone')
      .populate('items.product', 'name images category')
      .populate('items.farmer', 'name phone address');

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    // Ensure only buyer, related farmer, or admin can view
    const isBuyer = order.buyer._id.toString() === req.user.id;
    const isFarmer = order.items.some((i) => i.farmer._id.toString() === req.user.id);
    if (!isBuyer && !isFarmer && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorized' });

    res.status(200).json({ success: true, order });
  } catch (err) {
    next(err);
  }
};

// @desc    Update order status (farmer/admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Farmer/Admin
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    const validTransitions = {
      pending: ['confirmed', 'cancelled'],
      confirmed: ['processing', 'cancelled'],
      processing: ['dispatched'],
      dispatched: ['delivered'],
    };

    if (validTransitions[order.status] && !validTransitions[order.status].includes(status))
      return res.status(400).json({ success: false, message: `Cannot move from ${order.status} to ${status}` });

    order.status = status;
    if (status === 'delivered') order.deliveredAt = new Date();
    order.statusHistory.push({ status, note: note || '' });

    await order.save();
    res.status(200).json({ success: true, order });
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel order
// @route   PUT /api/orders/:id/cancel
// @access  Private/Buyer
exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    if (order.buyer.toString() !== req.user.id)
      return res.status(403).json({ success: false, message: 'Not authorized' });

    if (!['pending', 'confirmed'].includes(order.status))
      return res.status(400).json({ success: false, message: 'Order cannot be cancelled at this stage' });

    order.status = 'cancelled';
    order.cancelReason = req.body.reason || 'Cancelled by buyer';
    order.statusHistory.push({ status: 'cancelled', note: order.cancelReason });

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stockQuantity: item.quantity } });
    }

    await order.save();
    res.status(200).json({ success: true, order });
  } catch (err) {
    next(err);
  }
};

// @desc    Get orders for farmer's products
// @route   GET /api/orders/farmer-orders
// @access  Private/Farmer
exports.getFarmerOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = { $or: [{ 'items.farmer': req.user.id }, { 'products.farmer': req.user.id }] };
    if (status) query.status = status;

    const orders = await Order.find(query)
      .populate('buyer', 'name phone email address')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (err) {
    next(err);
  }
};
