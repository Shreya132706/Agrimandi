const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateCartItem, removeFromCart, clearCart } = require('../controllers/cartController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('customer'), getCart);
router.post('/add', protect, authorize('customer'), addToCart);
router.put('/update', protect, authorize('customer'), updateCartItem);
router.delete('/clear', protect, authorize('customer'), clearCart);
router.delete('/:productId', protect, authorize('customer'), removeFromCart);

module.exports = router;
