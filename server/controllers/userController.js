const { v4: uuidv4 } = require('uuid');
const { mockUsers } = require('../data/mockUsers');
const { mockProducts } = require('../data/mockProducts');
const User = require('../models/User');
const Product = require('../models/Product');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const useDB = () => process.env.MONGODB_ENABLED === 'true';

const getProfile = async (req, res) => {
  try {
    if (useDB()) {
      const user = await User.findById(req.user.dbId).lean();
      if (!user) return errorResponse(res, 'User not found', 404);
      const { password, refreshTokens, _resetOtp, _resetOtpExpires, ...userData } = user;
      return successResponse(res, userData);
    }
    const user = mockUsers.find(u => u.id === req.user.id);
    if (!user) return errorResponse(res, 'User not found', 404);
    const { password, refreshTokens, ...userData } = user;
    return successResponse(res, userData);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone, skinType, skinConcerns } = req.body;
    if (useDB()) {
      const user = await User.findById(req.user.dbId);
      if (!user) return errorResponse(res, 'User not found', 404);
      // Record phone changes in the security log so there's always a trail
      if (phone !== undefined && phone !== user.phone) {
        user.securityLog.push({
          action: user.phone ? 'phone_changed' : 'phone_added',
          detail: user.phone ? `Phone updated from ${user.phone} to ${phone}` : `Phone set to ${phone}`,
        });
        user.phone = phone;
      }
      if (name) user.name = name;
      if (skinType !== undefined) user.skinType = skinType;
      if (skinConcerns !== undefined) user.skinConcerns = skinConcerns;
      await user.save();
      const { password, refreshTokens, ...userData } = user.toObject();
      return successResponse(res, userData, 'Profile updated');
    }
    const user = mockUsers.find(u => u.id === req.user.id);
    if (!user) return errorResponse(res, 'User not found', 404);
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (skinType !== undefined) user.skinType = skinType;
    if (skinConcerns !== undefined) user.skinConcerns = skinConcerns;
    const { password, refreshTokens, ...userData } = user;
    return successResponse(res, userData, 'Profile updated');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getWishlist = async (req, res) => {
  try {
    if (useDB()) {
      const user = await User.findById(req.user.dbId).lean();
      const products = await Product.find({ id: { $in: user.wishlist } }).lean();
      return successResponse(res, products);
    }
    const user = mockUsers.find(u => u.id === req.user.id);
    const products = mockProducts.filter(p => user.wishlist.includes(p.id));
    return successResponse(res, products);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) return errorResponse(res, 'Product ID required', 400);
    if (useDB()) {
      const user = await User.findByIdAndUpdate(
        req.user.dbId,
        { $addToSet: { wishlist: productId } },
        { new: true }
      ).lean();
      return successResponse(res, { wishlist: user.wishlist }, 'Added to wishlist');
    }
    const user = mockUsers.find(u => u.id === req.user.id);
    if (!user.wishlist.includes(productId)) user.wishlist.push(productId);
    return successResponse(res, { wishlist: user.wishlist }, 'Added to wishlist');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    if (useDB()) {
      const user = await User.findByIdAndUpdate(
        req.user.dbId,
        { $pull: { wishlist: req.params.productId } },
        { new: true }
      ).lean();
      return successResponse(res, { wishlist: user.wishlist }, 'Removed from wishlist');
    }
    const user = mockUsers.find(u => u.id === req.user.id);
    user.wishlist = user.wishlist.filter(id => id !== req.params.productId);
    return successResponse(res, { wishlist: user.wishlist }, 'Removed from wishlist');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getAddresses = async (req, res) => {
  try {
    if (useDB()) {
      const user = await User.findById(req.user.dbId).lean();
      return successResponse(res, user.addresses || []);
    }
    const user = mockUsers.find(u => u.id === req.user.id);
    return successResponse(res, user.addresses);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const addAddress = async (req, res) => {
  try {
    const newAddr = { id: `ADDR-${uuidv4().slice(0, 8).toUpperCase()}`, ...req.body };
    if (useDB()) {
      const user = await User.findById(req.user.dbId);
      if (user.addresses.length === 0) newAddr.isDefault = true;
      user.addresses.push(newAddr);
      await user.save();
      return successResponse(res, newAddr, 'Address added', 201);
    }
    const user = mockUsers.find(u => u.id === req.user.id);
    const address = { ...newAddr, isDefault: user.addresses.length === 0 };
    user.addresses.push(address);
    return successResponse(res, address, 'Address added', 201);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const TIERS = [
  { name: 'Radiance',      min: 0,     max: 4999,     earnRate: 1, benefits: ['Earn 1 Siri Point per ₹1 spent', 'Early access to new launches'] },
  { name: 'Gold Veil',     min: 5000,  max: 19999,    earnRate: 1, benefits: ['Earn 1 Siri Point per ₹1 spent', 'Free standard shipping always', 'Birthday gift', 'Exclusive Gold member offers'] },
  { name: 'Obsidian Elite',min: 20000, max: Infinity, earnRate: 2, benefits: ['Earn 2 Siri Points per ₹1 spent', 'Free express shipping always', 'Birthday gift', 'Dedicated beauty advisor', 'Invitation to exclusive events'] },
];

const getRewards = async (req, res) => {
  try {
    let points = 0;
    let history = [];
    if (useDB()) {
      const user = await User.findById(req.user.dbId).lean();
      points = user.points || 0;
      history = (user.pointsHistory || []).slice(-20).reverse();
    } else {
      const user = mockUsers.find(u => u.id === req.user.id);
      points = user.rewardPoints || 0;
    }
    const currentTier = TIERS.find(t => points >= t.min && points <= t.max);
    const nextTier = TIERS[TIERS.indexOf(currentTier) + 1] || null;
    return successResponse(res, {
      points,
      tier: currentTier.name,
      currentTierDetails: currentTier,
      nextTier: nextTier?.name || null,
      pointsToNext: nextTier ? nextTier.min - points : 0,
      rupeesValue: Math.floor(points * 0.1),
      history,
    });
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return errorResponse(res, 'Current and new password are required', 400);
    if (newPassword.length < 8) return errorResponse(res, 'New password must be at least 8 characters', 400);
    if (!useDB()) return successResponse(res, null, 'Password updated (mock mode)');

    const user = await User.findById(req.user.dbId).select('+password');
    if (!user) return errorResponse(res, 'User not found', 404);
    if (user.googleId && !(await user.comparePassword(currentPassword))) {
      return errorResponse(res, 'This account uses Google Sign-In. Use "Forgot password" to set a password first.', 400);
    }
    if (!(await user.comparePassword(currentPassword))) {
      return errorResponse(res, 'Current password is incorrect', 400);
    }

    user.password = newPassword; // hashed by the pre-save hook
    user.securityLog.push({ action: 'password_changed', detail: 'Password changed from account settings' });
    // Existing sessions stay valid — refresh tokens are intentionally kept so the user is not locked out anywhere
    await user.save();
    return successResponse(res, null, 'Password updated successfully');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

module.exports = { getProfile, updateProfile, getWishlist, addToWishlist, removeFromWishlist, getAddresses, addAddress, getRewards, changePassword };
