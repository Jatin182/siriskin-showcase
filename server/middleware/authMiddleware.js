const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/apiResponse');
const { mockUsers } = require('../data/mockUsers');
const User = require('../models/User');

const useDB = () => process.env.MONGODB_ENABLED === 'true';

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return errorResponse(res, 'Not authorized — no token', 401);
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET || 'siriskin_access_secret');
    if (useDB()) {
      const user = await User.findById(decoded.id).lean();
      if (!user) return errorResponse(res, 'User not found', 401);
      req.user = { id: user._id.toString(), dbId: user._id, name: user.name, email: user.email, role: user.role };
    } else {
      const user = mockUsers.find(u => u.id === decoded.id);
      if (!user) return errorResponse(res, 'User not found', 401);
      req.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    }
    next();
  } catch (err) {
    return errorResponse(res, 'Token invalid or expired', 401);
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return errorResponse(res, 'Admin access required', 403);
  }
  next();
};

module.exports = { protect, adminOnly };
