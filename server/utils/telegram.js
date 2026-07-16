const https = require('https');

const isConfigured = () =>
  !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID &&
     !process.env.TELEGRAM_BOT_TOKEN.includes('your_bot'));

const post = (url, body) =>
  new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const opts = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) },
    };
    const req = https.request(url, opts, (res) => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => { try { resolve(JSON.parse(raw)); } catch (e) { reject(e); } });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });

const sendOrderAlert = async (order, isDB = true) => {
  if (!isConfigured()) {
    console.warn('[TELEGRAM] Not configured — set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in env vars');
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // Support both DB (mongoose doc) and mock order shapes
  const id        = order._id || order.id;
  const shipping  = order.shipping || order.shippingAddress || {};
  const items     = order.items || [];
  const subtotal  = order.subtotal || 0;
  const shipCost  = order.shippingCost || 0;
  const codCharge = order.codCharge || (order.notes?.includes('COD') ? 49 : 0);
  const discount  = order.discount || 0;
  const total     = order.total || 0;
  const method    = order.paymentMethod || '—';
  const status    = order.status || 'processing';

  const itemLines = items.map(i =>
    `  - ${i.name}${i.shade ? ` (${i.shade})` : ''}${i.size ? ` [${i.size}]` : ''} x${i.quantity} = Rs.${(i.price * i.quantity).toLocaleString('en-IN')}`
  ).join('\n');

  const text = [
    `🛍 NEW ORDER — SIRISKIN`,
    ``,
    `Order ID: ${id}`,
    `Status: ${status}  |  Payment: ${method.toUpperCase()}`,
    ``,
    `━━ CUSTOMER ━━`,
    `👤 ${shipping.name || '—'}`,
    `📧 ${shipping.email || '—'}`,
    `📱 ${shipping.phone || '—'}`,
    ``,
    `━━ ITEMS ━━`,
    itemLines || '  (no items)',
    ``,
    `━━ PRICING ━━`,
    `Subtotal  : Rs.${subtotal.toLocaleString('en-IN')}`,
    discount  > 0 ? `Discount  : -Rs.${discount.toLocaleString('en-IN')}` : null,
    `Shipping  : ${shipCost === 0 ? 'Free' : `Rs.${shipCost}`}`,
    codCharge > 0 ? `COD charge: Rs.${codCharge}` : null,
    `TOTAL     : Rs.${total.toLocaleString('en-IN')}`,
    ``,
    `━━ DELIVER TO ━━`,
    `${shipping.address || '—'}`,
    `${shipping.city || '—'}, ${shipping.state || '—'} - ${shipping.pincode || '—'}`,
  ].filter(l => l !== null).join('\n');

  try {
    await post(`https://api.telegram.org/bot${token}/sendMessage`, {
      chat_id: chatId,
      text,
    });
    console.log(`[TELEGRAM] Order alert sent for ${id}`);
  } catch (err) {
    console.error(`[TELEGRAM] Failed to send alert: ${err.message}`);
  }
};

module.exports = { sendOrderAlert, isConfigured };
