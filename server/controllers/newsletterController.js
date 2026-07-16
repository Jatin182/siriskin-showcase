const Subscriber = require('../models/Subscriber');
const { sendNewsletterConfirmation } = require('../utils/emailService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const useDB = () => process.env.MONGODB_ENABLED === 'true';

const subscribe = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return errorResponse(res, 'Please provide a valid email address', 400);
    }

    if (!useDB()) {
      try { await sendNewsletterConfirmation(email); } catch (e) { console.error('Email error:', e.message); }
      return successResponse(res, null, 'Welcome to the ritual!', 201);
    }

    const existing = await Subscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (existing.isActive) return errorResponse(res, 'You are already subscribed', 409);
      existing.isActive = true;
      await existing.save();
      try { await sendNewsletterConfirmation(email); } catch (e) { console.error('Email error:', e.message); }
      return successResponse(res, null, 'Welcome back to the ritual!');
    }

    await Subscriber.create({ email: email.toLowerCase() });
    try { await sendNewsletterConfirmation(email); } catch (e) { console.error('Email error:', e.message); }

    return successResponse(res, null, 'Welcome to the ritual!', 201);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

module.exports = { subscribe };
