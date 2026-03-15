const express = require('express');
const router = express.Router();
const { getDashboard, getAllUsers, updateUser, featureProduct, getAllOrders } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/dashboard', getDashboard);
router.get('/users', getAllUsers);
router.put('/users/:id', updateUser);
router.put('/products/:id/feature', featureProduct);
router.get('/orders', getAllOrders);

module.exports = router;
