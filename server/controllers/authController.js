const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const { OAuth2Client } = require('google-auth-library');
const { mockUsers } = require('../data/mockUsers');
const User = require('../models/User');
const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');
const { sendVerificationOTP, sendWelcomeEmail } = require('../utils/emailService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const useDB = () => process.env.MONGODB_ENABLED === 'true';
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// ── Register ────────────────────────────────────────────────────────────────
const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) return errorResponse(res, 'Name, email, and password are required', 400);
    if (password.length < 6) return errorResponse(res, 'Password must be at least 6 characters', 400);

    if (useDB()) {
      const existing = await User.findOne({ email }).select('+_verifyOtp +_verifyOtpExpires');

      // If unverified account exists, resend OTP rather than duplicate
      if (existing && !existing.isVerified) {
        const otp = generateOTP();
        existing._verifyOtp = otp;
        existing._verifyOtpExpires = Date.now() + 15 * 60 * 1000;
        await existing.save({ validateBeforeSave: false });
        let emailSent = false;
        try { await sendVerificationOTP(email, existing.name, otp); emailSent = true; }
        catch (e) { console.error('Email error:', e.message); }
        return successResponse(res, {
          requiresVerification: true, email,
          emailSent,
          ...(emailSent ? {} : { devOtp: otp }),
        }, emailSent ? 'OTP resent to your email' : 'OTP generated — email delivery failed, use code below');
      }

      if (existing) return errorResponse(res, 'Email already registered', 409);

      const otp = generateOTP();
      // Use updateOne after create so select:false fields are always written
      const user = await User.create({ name, email, password, phone: phone || '', isVerified: false });
      await User.updateOne({ _id: user._id }, { $set: { _verifyOtp: otp, _verifyOtpExpires: Date.now() + 15 * 60 * 1000 } });

      let emailSent = false;
      try {
        await sendVerificationOTP(email, name, otp);
        emailSent = true;
      } catch (e) {
        console.error('Email send error:', e.message);
      }

      return successResponse(res, {
        requiresVerification: true,
        email,
        emailSent,
        // Only expose OTP in response when email delivery failed — remove this in production once email is confirmed working
        ...(emailSent ? {} : { devOtp: otp }),
      }, emailSent ? 'OTP sent to your email' : 'Account created — email delivery failed, use code below', 201);
    }

    // Mock fallback
    if (mockUsers.find(u => u.email === email)) return errorResponse(res, 'Email already registered', 409);
    const hashed = await bcrypt.hash(password, 10);
    const newUser = {
      id: `USER-${uuidv4().slice(0, 8).toUpperCase()}`,
      name, email, password: hashed,
      phone: phone || '', role: 'user', isVerified: true,
      skinType: null, skinConcerns: [], wishlist: [], addresses: [],
      rewardPoints: 0, rewardTier: 'Radiance',
      createdAt: new Date().toISOString(), refreshTokens: [],
    };
    mockUsers.push(newUser);
    const accessToken = generateAccessToken(newUser.id, newUser.role);
    const refreshToken = generateRefreshToken(newUser.id);
    newUser.refreshTokens.push(refreshToken);
    const { password: _, refreshTokens: __, ...userData } = newUser;
    return successResponse(res, { user: userData, accessToken, refreshToken }, 'Registration successful', 201);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

// ── Verify Email OTP ─────────────────────────────────────────────────────────
const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return errorResponse(res, 'Email and OTP are required', 400);

    if (!useDB()) {
      // Mock mode — just log in directly
      const user = mockUsers.find(u => u.email === email);
      if (!user) return errorResponse(res, 'User not found', 404);
      user.isVerified = true;
      const accessToken = generateAccessToken(user.id, user.role);
      const refreshToken = generateRefreshToken(user.id);
      user.refreshTokens.push(refreshToken);
      const { password: _, refreshTokens: __, ...userData } = user;
      return successResponse(res, { user: userData, accessToken, refreshToken }, 'Email verified');
    }

    const user = await User.findOne({ email }).select('+_verifyOtp +_verifyOtpExpires +password');
    if (!user) return errorResponse(res, 'User not found', 404);
    if (user.isVerified) return errorResponse(res, 'Email already verified', 400);
    if (user._verifyOtp !== otp) return errorResponse(res, 'Incorrect OTP', 400);
    if (Date.now() > user._verifyOtpExpires) return errorResponse(res, 'OTP expired — please request a new one', 400);

    user.isVerified = true;
    user._verifyOtp = undefined;
    user._verifyOtpExpires = undefined;
    const accessToken = generateAccessToken(user._id.toString(), user.role);
    const refreshToken = generateRefreshToken(user._id.toString());
    user.refreshTokens = [refreshToken];
    await user.save({ validateBeforeSave: false });

    try { await sendWelcomeEmail(email, user.name); } catch (e) { console.error('Welcome email error:', e.message); }

    return successResponse(res, {
      user: { id: user._id, name: user.name, email: user.email, role: user.role, points: user.points },
      accessToken, refreshToken,
    }, 'Email verified successfully');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

// ── Resend OTP ────────────────────────────────────────────────────────────────
const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return errorResponse(res, 'Email required', 400);
    if (!useDB()) return successResponse(res, null, 'OTP resent');

    const user = await User.findOne({ email }).select('+_verifyOtp +_verifyOtpExpires');
    if (!user) return errorResponse(res, 'User not found', 404);
    if (user.isVerified) return errorResponse(res, 'Email already verified', 400);

    const otp = generateOTP();
    user._verifyOtp = otp;
    user._verifyOtpExpires = Date.now() + 15 * 60 * 1000;
    await user.save({ validateBeforeSave: false });

    try { await sendVerificationOTP(email, user.name, otp); }
    catch (e) { console.error('Email error:', e.message); }

    return successResponse(res, null, 'New OTP sent to your email');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

// ── Login ─────────────────────────────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return errorResponse(res, 'Email and password are required', 400);

    if (useDB()) {
      const user = await User.findOne({ email }).select('+password');
      if (!user) return errorResponse(res, 'Invalid email or password', 401);

      // Google-only account has no password
      if (!user.password) return errorResponse(res, 'Please sign in with Google', 401);

      if (!user.isVerified) {
        // Resend OTP silently
        const otp = generateOTP();
        user._verifyOtp = otp;
        user._verifyOtpExpires = Date.now() + 15 * 60 * 1000;
        await user.save({ validateBeforeSave: false });
        try { await sendVerificationOTP(email, user.name, otp); } catch {}
        return errorResponse(res, 'Please verify your email first. A new OTP has been sent.', 403, { requiresVerification: true, email });
      }

      const valid = await user.comparePassword(password);
      if (!valid) return errorResponse(res, 'Invalid email or password', 401);

      const accessToken = generateAccessToken(user._id.toString(), user.role);
      const refreshToken = generateRefreshToken(user._id.toString());
      user.refreshTokens = [...(user.refreshTokens || []), refreshToken];
      await user.save({ validateBeforeSave: false });

      return successResponse(res, {
        user: { id: user._id, name: user.name, email: user.email, role: user.role, points: user.points, skinType: user.skinType, skinConcerns: user.skinConcerns },
        accessToken, refreshToken,
      }, 'Login successful');
    }

    const user = mockUsers.find(u => u.email === email);
    if (!user) return errorResponse(res, 'Invalid email or password', 401);
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return errorResponse(res, 'Invalid email or password', 401);
    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);
    user.refreshTokens.push(refreshToken);
    const { password: _, refreshTokens: __, ...userData } = user;
    return successResponse(res, { user: userData, accessToken, refreshToken }, 'Login successful');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

// ── Google Auth ───────────────────────────────────────────────────────────────
const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) return errorResponse(res, 'Google credential required', 400);

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;

    if (!useDB()) {
      // Mock: find or create
      let user = mockUsers.find(u => u.email === email);
      if (!user) {
        user = {
          id: `USER-${uuidv4().slice(0, 8).toUpperCase()}`,
          name, email, password: null,
          role: 'user', isVerified: true,
          avatar: picture, skinType: null, skinConcerns: [],
          wishlist: [], addresses: [], rewardPoints: 0,
          refreshTokens: [],
        };
        mockUsers.push(user);
      }
      const accessToken = generateAccessToken(user.id, user.role);
      const refreshToken = generateRefreshToken(user.id);
      user.refreshTokens = [...(user.refreshTokens || []), refreshToken];
      const { password: _, refreshTokens: __, ...userData } = user;
      return successResponse(res, { user: userData, accessToken, refreshToken }, 'Google sign-in successful');
    }

    let user = await User.findOne({ $or: [{ googleId }, { email }] });
    if (!user) {
      user = await User.create({
        name, email, googleId,
        avatar: picture,
        isVerified: true,
        password: uuidv4(), // random password — Google users can't use password login
      });
    } else if (!user.googleId) {
      user.googleId = googleId;
      user.isVerified = true;
      if (!user.avatar && picture) user.avatar = picture;
      await user.save({ validateBeforeSave: false });
    }

    const accessToken = generateAccessToken(user._id.toString(), user.role);
    const refreshToken = generateRefreshToken(user._id.toString());
    user.refreshTokens = [...(user.refreshTokens || []), refreshToken];
    await user.save({ validateBeforeSave: false });

    return successResponse(res, {
      user: { id: user._id, name: user.name, email: user.email, role: user.role, points: user.points, avatar: user.avatar },
      accessToken, refreshToken,
    }, 'Google sign-in successful');
  } catch (err) {
    return errorResponse(res, 'Google sign-in failed: ' + err.message, 401);
  }
};

// ── Refresh Token ─────────────────────────────────────────────────────────────
const refreshToken = async (req, res) => {
  const { refreshToken: token } = req.body;
  if (!token) return errorResponse(res, 'Refresh token required', 400);
  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'siriskin_refresh_secret');
    if (useDB()) {
      const user = await User.findById(decoded.id);
      if (!user || !user.refreshTokens.includes(token)) return errorResponse(res, 'Invalid refresh token', 401);
      const accessToken = generateAccessToken(user._id.toString(), user.role);
      return successResponse(res, { accessToken }, 'Token refreshed');
    }
    const user = mockUsers.find(u => u.id === decoded.id);
    if (!user || !user.refreshTokens.includes(token)) return errorResponse(res, 'Invalid refresh token', 401);
    const accessToken = generateAccessToken(user.id, user.role);
    return successResponse(res, { accessToken }, 'Token refreshed');
  } catch {
    return errorResponse(res, 'Invalid or expired refresh token', 401);
  }
};

// ── Logout ────────────────────────────────────────────────────────────────────
const logout = async (req, res) => {
  const { refreshToken: token } = req.body;
  if (token) {
    if (useDB()) {
      await User.updateOne({ refreshTokens: token }, { $pull: { refreshTokens: token } });
    } else {
      const user = mockUsers.find(u => u.refreshTokens?.includes(token));
      if (user) user.refreshTokens = user.refreshTokens.filter(t => t !== token);
    }
  }
  return successResponse(res, null, 'Logged out successfully');
};

// ── Forgot / Reset Password ───────────────────────────────────────────────────
const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const otp = generateOTP();
  const expiry = Date.now() + 10 * 60 * 1000;
  if (useDB()) {
    await User.updateOne({ email }, { _resetOtp: otp, _resetOtpExpires: expiry });
  } else {
    const user = mockUsers.find(u => u.email === email);
    if (user) { user._resetOtp = otp; user._resetOtpExpires = expiry; }
  }
  console.log(`[OTP] Password reset for ${email}: ${otp}`);
  return successResponse(res, null, 'OTP sent to email');
};

const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (newPassword?.length < 6) return errorResponse(res, 'Password must be at least 6 characters', 400);
  if (useDB()) {
    const user = await User.findOne({ email, _resetOtp: otp, _resetOtpExpires: { $gt: Date.now() } });
    if (!user) return errorResponse(res, 'Invalid or expired OTP', 400);
    user.password = newPassword;
    user._resetOtp = undefined;
    user._resetOtpExpires = undefined;
    await user.save();
  } else {
    const user = mockUsers.find(u => u.email === email);
    if (!user || user._resetOtp !== otp || Date.now() > user._resetOtpExpires) {
      return errorResponse(res, 'Invalid or expired OTP', 400);
    }
    user.password = await bcrypt.hash(newPassword, 10);
    delete user._resetOtp;
    delete user._resetOtpExpires;
  }
  return successResponse(res, null, 'Password reset successful');
};

module.exports = { register, verifyEmail, resendOtp, login, googleAuth, refreshToken, logout, forgotPassword, resetPassword };
