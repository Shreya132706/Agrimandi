const express = require('express');
const router = express.Router();
const { addReview, getProductReviews, getFarmerReviews } = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('buyer'), addReview);
router.get('/product/:productId', getProductReviews);
router.get('/farmer/:farmerId', getFarmerReviews);

module.exports = router;
