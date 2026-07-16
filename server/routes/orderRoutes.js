const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getOrderById, cancelOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { sendOrderAlert, isConfigured } = require('../utils/telegram');

router.post('/', protect, createOrder);
router.get('/', protect, getUserOrders);

// Temporary test route — MUST be before /:id or Express will swallow it
router.get('/test-telegram', async (req, res) => {
  if (!isConfigured()) return res.json({ ok: false, reason: 'TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set in env' });
  try {
    await sendOrderAlert({
      _id: 'TEST-' + Date.now(),
      shipping: { name: 'Test Customer', email: 'test@siriskin.com', phone: '9876543210', address: '42 MG Road', city: 'Bengaluru', state: 'Karnataka', pincode: '560034' },
      items: [{ name: 'Blue Lotus Mask', price: 1299, quantity: 1 }],
      subtotal: 1299, shippingCost: 0, discount: 0, total: 1299,
      paymentMethod: 'upi', status: 'processing'
    }, true);
    res.json({ ok: true, message: 'Telegram alert sent — check your phone' });
  } catch (e) {
    res.json({ ok: false, error: e.message });
  }
});

router.get('/:id', protect, getOrderById);
router.put('/:id/cancel', protect, cancelOrder);

module.exports = router;
