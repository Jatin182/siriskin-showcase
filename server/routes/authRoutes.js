const express = require('express');
const router = express.Router();
const {
  register, verifyEmail, resendOtp,
  login, googleAuth,
  refreshToken, logout,
  forgotPassword, resetPassword,
} = require('../controllers/authController');
const { authLimiter } = require('../middleware/rateLimiter');
const { sendVerificationOTP, isEmailConfigured } = require('../utils/emailService');

router.post('/register',        authLimiter, register);
router.post('/verify-email',    authLimiter, verifyEmail);
router.post('/resend-otp',      authLimiter, resendOtp);
router.post('/login',           authLimiter, login);
router.post('/google',          authLimiter, googleAuth);
router.post('/refresh',         refreshToken);
router.post('/logout',          logout);
router.post('/forgot-password', authLimiter, forgotPassword);
router.post('/reset-password',  authLimiter, resetPassword);

// Test email delivery — call this to verify SMTP config works
router.post('/test-email', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: 'Email required' });
  if (!isEmailConfigured()) {
    return res.status(503).json({
      success: false,
      message: 'Email not configured on server. Set EMAIL_USER and EMAIL_PASS env vars on Render.',
    });
  }
  try {
    await sendVerificationOTP(email, 'Test User', '123456');
    res.json({ success: true, message: `Test OTP email sent to ${email}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
