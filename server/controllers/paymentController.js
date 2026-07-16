const { v4: uuidv4 } = require('uuid');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createPaymentOrder = async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;
    if (!amount) return errorResponse(res, 'Amount is required', 400);

    if (process.env.RAZORPAY_ENABLED === 'true') {
      const Razorpay = require('razorpay');
      const razorpay = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
      const order = await razorpay.orders.create({ amount: amount * 100, currency, receipt: receipt || `rcpt_${uuidv4().slice(0, 8)}` });
      return successResponse(res, { orderId: order.id, amount: order.amount, currency: order.currency, keyId: process.env.RAZORPAY_KEY_ID });
    }

    // Mock payment order
    const mockOrderId = `order_mock_${uuidv4().slice(0, 16)}`;
    return successResponse(res, { orderId: mockOrderId, amount: amount * 100, currency, keyId: 'rzp_mock', isMock: true });
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const verifyPayment = (req, res) => {
  try {
    if (process.env.RAZORPAY_ENABLED === 'true') {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
      const crypto = require('crypto');
      const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex');
      if (expected !== razorpay_signature) return errorResponse(res, 'Payment verification failed', 400);
      return successResponse(res, { paymentId: razorpay_payment_id, verified: true }, 'Payment verified');
    }
    // Simulate success
    return successResponse(res, { paymentId: `pay_mock_${uuidv4().slice(0, 16)}`, verified: true }, 'Payment simulated successfully');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getPaymentMethods = (req, res) => {
  return successResponse(res, {
    methods: [
      { id: 'upi', name: 'UPI', icon: 'upi', enabled: true },
      { id: 'card', name: 'Credit / Debit Card', icon: 'card', enabled: true },
      { id: 'netbanking', name: 'Net Banking', icon: 'bank', enabled: true },
      { id: 'wallet', name: 'Wallets', icon: 'wallet', enabled: true },
      { id: 'emi', name: 'EMI', icon: 'emi', enabled: true },
    ],
    razorpayEnabled: process.env.RAZORPAY_ENABLED === 'true'
  });
};

module.exports = { createPaymentOrder, verifyPayment, getPaymentMethods };
