const express = require('express');
const router = express.Router();
const {
  placeOrder, getMyOrders, getOrder, updateOrderStatus,
  cancelOrder, getFarmerOrders
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('customer'), placeOrder);
router.get('/my-orders', protect, authorize('customer'), getMyOrders);
router.get('/farmer-orders', protect, authorize('seller'), getFarmerOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/status', protect, authorize('seller', 'admin'), updateOrderStatus);
router.put('/:id/cancel', protect, authorize('customer'), cancelOrder);

module.exports = router;
