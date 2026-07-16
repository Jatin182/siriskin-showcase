const { v4: uuidv4 } = require('uuid');
const { mockOrders } = require('../data/mockOrders');
const Order = require('../models/Order');
const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { sendOrderConfirmation } = require('../utils/emailService');
const { sendOrderAlert } = require('../utils/telegram');

const useDB = () => process.env.MONGODB_ENABLED === 'true';

const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, paymentId, promoCode, deliveryMethod } = req.body;
    if (!items?.length || !shippingAddress) return errorResponse(res, 'Items and shipping address are required', 400);

    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const discount = promoCode === 'SIRI10' ? Math.round(subtotal * 0.1) : 0;
    const shippingCost = req.body.freeShipping ? 0 : deliveryMethod === 'express' ? 149 : subtotal >= 999 ? 0 : 149;
    const codCharge = (paymentMethod === 'cod' || req.body.codCharge > 0) ? 49 : 0;
    const total = subtotal - discount + shippingCost + codCharge;

    if (useDB()) {
      const order = await Order.create({
        userId: req.user.dbId,
        items: items.map(i => ({
          productId: i.productId || i.id,
          name: i.name,
          image: i.image,
          price: i.price,
          quantity: i.quantity,
          shade: i.shade,
          size: i.size,
        })),
        shipping: shippingAddress,
        subtotal,
        shippingCost,
        discount,
        total,
        paymentMethod: paymentMethod || 'simulate',
        razorpayPaymentId: paymentId || `sim_${uuidv4().slice(0, 8)}`,
        status: 'processing',
        paymentStatus: 'paid',
        notes: codCharge > 0 ? 'COD charge included in total' : undefined,
      });
      // Send order confirmation email
      try {
        const emailTo = order.shipping?.email || req.user?.email;
        if (emailTo) await sendOrderConfirmation(emailTo, order.shipping?.name || 'Customer', order);
      } catch (e) { console.error('Order email error:', e.message); }

      // Notify owner on Telegram
      sendOrderAlert(order, true)
        .catch(e => console.error('[TELEGRAM] Alert failed:', e.message));

      // Award Siri Points — Obsidian Elite (20,000+ pts) earns 2x, everyone else 1x
      try {
        const buyer = await User.findById(req.user.dbId).select('points');
        if (buyer) {
          const earnRate = (buyer.points || 0) >= 20000 ? 2 : 1;
          const earned = Math.round(total * earnRate);
          await User.updateOne(
            { _id: req.user.dbId },
            {
              $inc: { points: earned },
              $push: { pointsHistory: { orderId: String(order._id), points: earned, reason: `Order ${String(order._id).slice(-6).toUpperCase()} — Rs.${total} x${earnRate}` } },
            }
          );
        }
      } catch (e) { console.error('Points award error:', e.message); }

      return successResponse(res, order, 'Order created successfully', 201);
    }

    const order = {
      id: `ORD-${Date.now()}`,
      userId: req.user.id,
      orderNumber: `SS${Date.now().toString().slice(-6)}`,
      items, subtotal, discount, shippingCost, codCharge, total,
      promoCode: promoCode || null,
      shippingAddress,
      paymentMethod: paymentMethod || 'simulate',
      paymentId: paymentId || `sim_${uuidv4().slice(0, 8)}`,
      status: 'processing',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    };
    mockOrders.push(order);

    // Notify owner on Telegram
    sendOrderAlert(order, false).catch(() => {});

    return successResponse(res, order, 'Order created successfully', 201);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getUserOrders = async (req, res) => {
  try {
    if (useDB()) {
      const orders = await Order.find({ userId: req.user.dbId }).sort({ createdAt: -1 }).lean();
      return successResponse(res, orders);
    }
    const orders = mockOrders.filter(o => o.userId === req.user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return successResponse(res, orders);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getOrderById = async (req, res) => {
  try {
    if (useDB()) {
      const order = await Order.findOne({ _id: req.params.id, userId: req.user.dbId }).lean();
      if (!order) return errorResponse(res, 'Order not found', 404);
      return successResponse(res, order);
    }
    const order = mockOrders.find(o => o.id === req.params.id && o.userId === req.user.id);
    if (!order) return errorResponse(res, 'Order not found', 404);
    return successResponse(res, order);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const cancelOrder = async (req, res) => {
  try {
    if (useDB()) {
      const order = await Order.findOne({ _id: req.params.id, userId: req.user.dbId });
      if (!order) return errorResponse(res, 'Order not found', 404);
      if (['shipped', 'delivered'].includes(order.status)) {
        return errorResponse(res, `Cannot cancel an order that is already ${order.status}`, 400);
      }
      order.status = 'cancelled';
      await order.save();
      return successResponse(res, order, 'Order cancelled successfully');
    }
    const order = mockOrders.find(o => o.id === req.params.id && o.userId === req.user.id);
    if (!order) return errorResponse(res, 'Order not found', 404);
    if (['shipped', 'delivered'].includes(order.status)) {
      return errorResponse(res, `Cannot cancel an order that is already ${order.status}`, 400);
    }
    order.status = 'cancelled';
    return successResponse(res, order, 'Order cancelled successfully');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

module.exports = { createOrder, getUserOrders, getOrderById, cancelOrder };
