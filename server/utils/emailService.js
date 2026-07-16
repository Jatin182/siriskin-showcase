const nodemailer = require('nodemailer');

const isEmailConfigured = () =>
  !!(process.env.EMAIL_USER &&
  process.env.EMAIL_PASS &&
  process.env.EMAIL_USER.includes('@') &&
  !process.env.EMAIL_USER.includes('your.gmail') &&
  process.env.EMAIL_PASS.length >= 10);

const createTransporter = () =>
  nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // STARTTLS — port 465 SSL is blocked on Render free tier
    family: 4,     // Force IPv4 — Render free tier blocks IPv6
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: 15000,
    socketTimeout: 30000,
    tls: { rejectUnauthorized: false },
  });

// Verify SMTP connection on startup
const verifyEmailConfig = async () => {
  if (!isEmailConfigured()) {
    console.warn('\n⚠️  [EMAIL] Not configured — set EMAIL_USER and EMAIL_PASS in env vars');
    console.warn('⚠️  [EMAIL] OTPs will only appear in console logs\n');
    return;
  }
  try {
    const t = createTransporter();
    await t.verify();
    console.log(`✦ [EMAIL] SMTP verified — sending from ${process.env.EMAIL_USER}`);
  } catch (err) {
    console.error(`\n❌ [EMAIL] SMTP verification FAILED: ${err.message}`);
    console.error('❌ [EMAIL] Check EMAIL_USER and EMAIL_PASS (use Gmail App Password, not regular password)\n');
  }
};

const safeSend = async (mailOptions) => {
  if (!isEmailConfigured()) {
    console.warn(`[EMAIL] Skipping send to ${mailOptions.to} — not configured`);
    return { skipped: true };
  }
  const t = createTransporter();
  try {
    const info = await t.sendMail(mailOptions);
    console.log(`[EMAIL] Sent to ${mailOptions.to} — messageId: ${info.messageId}`);
    return info;
  } catch (err) {
    console.error(`[EMAIL] FAILED sending to ${mailOptions.to}: ${err.message}`);
    throw err;
  }
};

const sendVerificationOTP = async (to, name, otp) => {
  console.log(`\n[OTP] ════════════════════════════`);
  console.log(`[OTP] Email : ${to}`);
  console.log(`[OTP] Code  : ${otp}`);
  console.log(`[OTP] Expires in 15 minutes`);
  console.log(`[OTP] ════════════════════════════\n`);

  await safeSend({
    from: `"SIRISKIN ✦" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Verify your SIRISKIN account — Your OTP is inside',
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0D0B14;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D0B14;padding:40px 20px;">
    <tr><td align="center">
      <table width="520" cellpadding="0" cellspacing="0" style="background:#12101A;border:1px solid rgba(201,169,110,0.25);border-radius:2px;overflow:hidden;">
        <tr><td style="background:linear-gradient(135deg,#1a1626 0%,#12101A 100%);padding:40px 48px 32px;text-align:center;border-bottom:1px solid rgba(201,169,110,0.15);">
          <p style="margin:0;letter-spacing:0.35em;font-size:11px;color:#C9A96E;font-family:'Georgia',serif;text-transform:uppercase;">✦ &nbsp; SIRISKIN &nbsp; ✦</p>
          <p style="margin:8px 0 0;letter-spacing:0.12em;font-size:10px;color:rgba(201,169,110,0.5);font-family:'Georgia',serif;text-transform:uppercase;">The Art of Luminous Skin</p>
        </td></tr>
        <tr><td style="padding:40px 48px;">
          <p style="margin:0 0 8px;font-size:22px;color:#FAF7F2;letter-spacing:0.04em;font-family:'Georgia',serif;">Welcome, ${name}</p>
          <p style="margin:0 0 28px;font-size:13px;color:#8A8599;line-height:1.7;font-family:'Georgia',serif;">Thank you for joining the SIRISKIN ritual. Enter the verification code below to activate your account.</p>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td align="center" style="padding:28px 0;">
              <div style="display:inline-block;background:#0D0B14;border:1px solid rgba(201,169,110,0.4);border-radius:2px;padding:20px 40px;">
                <p style="margin:0 0 6px;letter-spacing:0.2em;font-size:10px;color:#8A8599;text-transform:uppercase;font-family:'Georgia',serif;">Your Verification Code</p>
                <p style="margin:0;letter-spacing:0.3em;font-size:36px;color:#C9A96E;font-family:'Georgia',serif;font-weight:bold;">${otp}</p>
                <p style="margin:8px 0 0;font-size:11px;color:#8A8599;font-family:'Georgia',serif;">Valid for 15 minutes</p>
              </div>
            </td></tr>
          </table>
          <p style="margin:0 0 24px;font-size:12px;color:#8A8599;line-height:1.7;font-family:'Georgia',serif;">If you did not create a SIRISKIN account, you can safely ignore this email.</p>
          <hr style="border:none;border-top:1px solid rgba(201,169,110,0.1);margin:0 0 24px;">
          <p style="margin:0;font-size:11px;color:#4A4757;font-family:'Georgia',serif;text-align:center;">SIRISKIN · Premium Beauty &amp; Skincare · India</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });
};

const sendWelcomeEmail = async (to, name) => {
  console.log(`[EMAIL] Sending welcome email to ${to}`);
  await safeSend({
    from: `"SIRISKIN ✦" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Welcome to SIRISKIN — Your ritual begins',
    html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0D0B14;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D0B14;padding:40px 20px;">
    <tr><td align="center">
      <table width="520" cellpadding="0" cellspacing="0" style="background:#12101A;border:1px solid rgba(201,169,110,0.25);border-radius:2px;">
        <tr><td style="background:linear-gradient(135deg,#1a1626 0%,#12101A 100%);padding:40px 48px 32px;text-align:center;border-bottom:1px solid rgba(201,169,110,0.15);">
          <p style="margin:0;letter-spacing:0.35em;font-size:11px;color:#C9A96E;text-transform:uppercase;">✦ &nbsp; SIRISKIN &nbsp; ✦</p>
        </td></tr>
        <tr><td style="padding:40px 48px;">
          <p style="margin:0 0 16px;font-size:22px;color:#FAF7F2;letter-spacing:0.04em;">Your account is verified, ${name}</p>
          <p style="margin:0 0 24px;font-size:13px;color:#8A8599;line-height:1.7;">You're now part of the SIRISKIN ritual. Explore our curated collection of luxury skincare crafted for luminous skin.</p>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td align="center">
              <a href="https://siriskin.com" style="display:inline-block;background:linear-gradient(135deg,#C9A96E,#B8935A);color:#0D0B14;text-decoration:none;padding:14px 36px;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;">Shop Now</a>
            </td></tr>
          </table>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });
};

const sendNewsletterConfirmation = async (to) => {
  console.log(`[EMAIL] Sending newsletter confirmation to ${to}`);
  await safeSend({
    from: `"SIRISKIN ✦" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'You\'re in the ritual — Welcome to SIRISKIN',
    html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0D0B14;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D0B14;padding:40px 20px;">
    <tr><td align="center">
      <table width="520" cellpadding="0" cellspacing="0" style="background:#12101A;border:1px solid rgba(201,169,110,0.25);border-radius:2px;">
        <tr><td style="background:linear-gradient(135deg,#4A1528 0%,#12101A 100%);padding:40px 48px 32px;text-align:center;border-bottom:1px solid rgba(201,169,110,0.15);">
          <p style="margin:0;letter-spacing:0.35em;font-size:11px;color:#C9A96E;text-transform:uppercase;">✦ &nbsp; SIRISKIN &nbsp; ✦</p>
          <p style="margin:8px 0 0;letter-spacing:0.12em;font-size:10px;color:rgba(201,169,110,0.5);text-transform:uppercase;">The Art of Luminous Skin</p>
        </td></tr>
        <tr><td style="padding:40px 48px;">
          <p style="margin:0 0 12px;font-size:26px;color:#FAF7F2;letter-spacing:0.04em;">You're in the ritual ✦</p>
          <p style="margin:0 0 20px;font-size:13px;color:#8A8599;line-height:1.8;">You've joined the SIRISKIN inner circle. Here's what to expect:</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;">
            ${['Early access to new launches', 'Exclusive member-only offers', 'Skincare wisdom from our experts', 'Ritual tips and beauty secrets'].map(item => `
            <tr><td style="padding:8px 0;border-bottom:1px solid rgba(201,169,110,0.08);">
              <p style="margin:0;font-size:12px;color:#C9A96E;">✦ &nbsp;<span style="color:#8A8599;">${item}</span></p>
            </td></tr>`).join('')}
          </table>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td align="center">
              <a href="https://siriskin.com" style="display:inline-block;background:linear-gradient(135deg,#C9A96E,#B8935A);color:#0D0B14;text-decoration:none;padding:14px 36px;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;">Shop the Collection</a>
            </td></tr>
          </table>
          <hr style="border:none;border-top:1px solid rgba(201,169,110,0.1);margin:28px 0;">
          <p style="margin:0;font-size:11px;color:#4A4757;text-align:center;">SIRISKIN · Premium Beauty &amp; Skincare · India</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });
};

const sendOrderConfirmation = async (to, name, order) => {
  console.log(`[EMAIL] Sending order confirmation to ${to} for order ${order._id || order.id}`);
  const itemRows = (order.items || []).map(i =>
    `<tr><td style="padding:8px 0;border-bottom:1px solid rgba(201,169,110,0.08);font-family:'Georgia',serif;font-size:12px;color:#8A8599;">${i.name}${i.shade ? ` — ${i.shade}` : ''}</td><td style="text-align:right;font-size:12px;color:#C9A96E;">x${i.quantity} &nbsp; ₹${(i.price * i.quantity).toLocaleString('en-IN')}</td></tr>`
  ).join('');

  await safeSend({
    from: `"SIRISKIN ✦" <${process.env.EMAIL_USER}>`,
    to,
    subject: `Order Confirmed ✦ — ${order._id || order.id}`,
    html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0D0B14;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D0B14;padding:40px 20px;">
    <tr><td align="center">
      <table width="520" cellpadding="0" cellspacing="0" style="background:#12101A;border:1px solid rgba(201,169,110,0.25);border-radius:2px;">
        <tr><td style="background:linear-gradient(135deg,#1a1626 0%,#12101A 100%);padding:40px 48px 32px;text-align:center;border-bottom:1px solid rgba(201,169,110,0.15);">
          <p style="margin:0;letter-spacing:0.35em;font-size:11px;color:#C9A96E;text-transform:uppercase;">✦ &nbsp; SIRISKIN &nbsp; ✦</p>
        </td></tr>
        <tr><td style="padding:40px 48px;">
          <p style="margin:0 0 8px;font-size:22px;color:#FAF7F2;">Order Confirmed, ${name} ✦</p>
          <p style="margin:0 0 20px;font-size:13px;color:#8A8599;line-height:1.7;">Thank you for your order. We're getting it ready for you.</p>
          <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#C9A96E;">Order ID</p>
          <p style="margin:0 0 24px;font-size:14px;color:#FAF7F2;">${order._id || order.id}</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">
            ${itemRows}
          </table>
          <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid rgba(201,169,110,0.15);padding-top:16px;">
            <tr>
              <td style="font-size:11px;color:#8A8599;">Subtotal</td>
              <td style="text-align:right;font-size:11px;color:#FAF7F2;">₹${(order.subtotal||0).toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td style="font-size:11px;color:#8A8599;padding-top:6px;">Shipping</td>
              <td style="text-align:right;font-size:11px;color:#FAF7F2;padding-top:6px;">${order.shippingCost === 0 ? 'Free' : `₹${order.shippingCost}`}</td>
            </tr>
            <tr>
              <td style="font-size:14px;color:#FAF7F2;padding-top:10px;font-weight:bold;">Total</td>
              <td style="text-align:right;font-size:14px;color:#C9A96E;padding-top:10px;font-weight:bold;">₹${(order.total||0).toLocaleString('en-IN')}</td>
            </tr>
          </table>
          ${order.shipping ? `
          <div style="margin-top:24px;padding:16px;border:1px solid rgba(201,169,110,0.1);">
            <p style="margin:0 0 8px;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#C9A96E;">Delivering to</p>
            <p style="margin:0;font-size:12px;color:#8A8599;line-height:1.7;">${order.shipping.name}<br>${order.shipping.address}, ${order.shipping.city}, ${order.shipping.state} – ${order.shipping.pincode}<br>${order.shipping.phone}</p>
          </div>` : ''}
          <hr style="border:none;border-top:1px solid rgba(201,169,110,0.1);margin:28px 0 16px;">
          <p style="margin:0;font-size:11px;color:#4A4757;text-align:center;">SIRISKIN · Premium Beauty &amp; Skincare · India</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });
};

module.exports = { sendVerificationOTP, sendWelcomeEmail, sendNewsletterConfirmation, sendOrderConfirmation, verifyEmailConfig, isEmailConfigured };
