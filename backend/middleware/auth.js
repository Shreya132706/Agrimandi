const jwt = require('jsonwebtoken');
const User = require('../models/User');

const normalizeRole = (role) => {
  if (role === 'farmer') return 'seller';
  if (role === 'buyer') return 'customer';
  return role;
};

// Protect routes — must be logged in
exports.protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    req.user.role = normalizeRole(req.user.role);
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

// Role-based access
exports.authorize = (...roles) => {
  const normalizedAllowed = roles.map(normalizeRole);
  return (req, res, next) => {
    if (!normalizedAllowed.includes(normalizeRole(req.user.role))) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not authorized to access this route`,
      });
    }
    next();
  };
};

exports.ensureApprovedSeller = (req, res, next) => {
  if (normalizeRole(req.user.role) !== 'seller') return next();
  if (req.user.seller_status !== 'approved') {
    return res.status(403).json({
      success: false,
      message: 'Seller account is not approved yet',
    });
  }
  next();
};
