const express = require('express');
const router = express.Router();
const {
  getProducts, getProduct, createProduct, updateProduct,
  deleteProduct, getMyProducts, getFeaturedProducts, getByCategory
} = require('../controllers/productController');
const { protect, authorize, ensureApprovedSeller } = require('../middleware/auth');

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/my-listings', protect, authorize('seller'), ensureApprovedSeller, getMyProducts);
router.get('/category/:category', getByCategory);
router.get('/:id', getProduct);
router.post('/', protect, authorize('seller', 'admin'), ensureApprovedSeller, createProduct);
router.put('/:id', protect, authorize('seller', 'admin'), ensureApprovedSeller, updateProduct);
router.delete('/:id', protect, authorize('seller', 'admin'), ensureApprovedSeller, deleteProduct);

module.exports = router;
