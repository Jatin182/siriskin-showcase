import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { formatPrice } from '../utils/formatPrice';
import { FREE_SHIPPING_THRESHOLD } from '../utils/constants';
import api from '../services/api';
import toast from 'react-hot-toast';

const STEPS = ['Address', 'Payment', 'Confirm'];
const TOAST = { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } };

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa',
  'Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala',
  'Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland',
  'Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura',
  'Uttar Pradesh','Uttarakhand','West Bengal',
  'Andaman & Nicobar Islands','Chandigarh','Delhi','Jammu & Kashmir',
  'Ladakh','Lakshadweep','Puducherry',
];

const FieldError = ({ msg }) => msg ? <p className="font-jost text-[10px] text-red-400 mt-1">{msg}</p> : null;

const StepIndicator = ({ step }) => (
  <div className="flex items-center justify-center gap-3 mb-10">
    {STEPS.map((s, i) => (
      <div key={s} className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-[9px] font-jost transition-all ${
            i < step ? 'bg-champagne/20 border-champagne text-champagne' :
            i === step ? 'border-champagne text-champagne' :
            'border-stone/20 text-stone/30'
          }`}>
            {i < step ? '✓' : i + 1}
          </div>
          <span className={`font-jost text-[10px] tracking-[0.15em] uppercase ${i === step ? 'text-champagne' : i < step ? 'text-stone' : 'text-stone/30'}`}>{s}</span>
        </div>
        {i < STEPS.length - 1 && <span className="text-stone/20 text-xs">—</span>}
      </div>
    ))}
  </div>
);

// ── Address Step ─────────────────────────────────────────────────────────────
const AddressStep = ({ user, onNext }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: user?.email || '',
      firstName: user?.name?.split(' ')[0] || '',
      lastName: user?.name?.split(' ').slice(1).join(' ') || '',
      phone: user?.phone || '',
      address: '', city: '', pincode: '', state: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <div className="bg-midnight border border-champagne/10 p-6 space-y-4">
        <p className="font-cormorant text-ivory text-xl mb-1">Contact & Delivery</p>
        <p className="font-jost text-[10px] text-stone/60 tracking-wide -mt-2 mb-4">All fields are required</p>

        {/* Email — read-only, pre-filled */}
        <div>
          <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">Email</label>
          <input
            {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })}
            className="input-luxury w-full text-sm bg-white/5 cursor-not-allowed opacity-70"
            readOnly
          />
          <FieldError msg={errors.email?.message} />
        </div>

        {/* Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">First Name</label>
            <input {...register('firstName', { required: 'Required' })} className="input-luxury w-full text-sm" placeholder="First name" />
            <FieldError msg={errors.firstName?.message} />
          </div>
          <div>
            <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">Last Name</label>
            <input {...register('lastName', { required: 'Required' })} className="input-luxury w-full text-sm" placeholder="Last name" />
            <FieldError msg={errors.lastName?.message} />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">Mobile Number</label>
          <input
            {...register('phone', {
              required: 'Mobile number is required',
              pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' },
            })}
            className="input-luxury w-full text-sm" placeholder="98765 43210" maxLength={10} type="tel"
          />
          <FieldError msg={errors.phone?.message} />
        </div>

        {/* Address */}
        <div>
          <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">Address</label>
          <input
            {...register('address', { required: 'Address is required', minLength: { value: 10, message: 'Please enter a complete address' } })}
            className="input-luxury w-full text-sm" placeholder="House / Flat no., Street, Area"
          />
          <FieldError msg={errors.address?.message} />
        </div>

        {/* City + PIN */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">City</label>
            <input {...register('city', { required: 'City is required' })} className="input-luxury w-full text-sm" placeholder="Mumbai" />
            <FieldError msg={errors.city?.message} />
          </div>
          <div>
            <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">PIN Code</label>
            <input
              {...register('pincode', {
                required: 'PIN code is required',
                pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter a valid 6-digit PIN code' },
              })}
              className="input-luxury w-full text-sm" placeholder="400001" maxLength={6} type="tel"
            />
            <FieldError msg={errors.pincode?.message} />
          </div>
        </div>

        {/* State */}
        <div>
          <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone/60 mb-1 block">State</label>
          <select
            {...register('state', { required: 'Please select your state' })}
            className="input-luxury w-full text-sm bg-midnight"
          >
            <option value="">Select state</option>
            {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <FieldError msg={errors.state?.message} />
        </div>
      </div>

      <button type="submit" className="w-full btn-luxury btn-luxury-gold text-[10px] h-12 mt-6 tracking-widest">
        CONTINUE TO PAYMENT
      </button>
    </form>
  );
};

// ── Payment Step ─────────────────────────────────────────────────────────────
const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm, BHIM' },
  { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', desc: 'All major Indian banks' },
  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay ₹49 extra COD charge' },
];

const PaymentStep = ({ onNext, onBack }) => {
  const [method, setMethod] = useState('upi');

  return (
    <div>
      <div className="bg-midnight border border-champagne/10 p-6 space-y-3">
        <p className="font-cormorant text-ivory text-xl mb-4">Payment Method</p>

        {PAYMENT_METHODS.map(m => (
          <label
            key={m.id}
            onClick={() => setMethod(m.id)}
            className={`flex items-center gap-4 p-4 border cursor-pointer transition-all ${method === m.id ? 'border-champagne/50 bg-champagne/5' : 'border-champagne/10 hover:border-champagne/25'}`}
          >
            <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${method === m.id ? 'border-champagne' : 'border-stone/40'}`}>
              {method === m.id && <div className="w-2 h-2 rounded-full bg-champagne" />}
            </div>
            <div>
              <p className="font-jost text-ivory text-xs tracking-wide">{m.label}</p>
              <p className="font-jost text-stone text-[10px] mt-0.5">{m.desc}</p>
            </div>
          </label>
        ))}

        <AnimatePresence mode="wait">
          {method !== 'cod' ? (
            <motion.div key="razorpay" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-1">
              <div className="bg-champagne/5 border border-champagne/15 p-3 flex items-center gap-3">
                <Lock size={12} className="text-champagne flex-shrink-0" />
                <p className="font-jost text-stone text-xs leading-relaxed">
                  You'll complete payment securely via{' '}
                  <span className="text-champagne font-medium">Razorpay</span> — India's trusted payment gateway.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div key="cod" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-1">
              <div className="bg-champagne/5 border border-champagne/15 p-3">
                <p className="font-jost text-stone text-xs leading-relaxed">
                  A COD handling charge of <span className="text-champagne">₹49</span> will be added to your order total. Please keep exact change ready at delivery.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2 pt-2">
          <Lock size={11} className="text-stone/60" />
          <span className="font-jost text-[9px] text-stone/50 tracking-wide">256-bit SSL secured • Your data is safe</span>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button type="button" onClick={onBack} className="w-1/3 btn-luxury border border-champagne/20 text-champagne text-[10px] h-12 hover:border-champagne/50 transition-colors">
          BACK
        </button>
        <button onClick={() => onNext({ method })} className="flex-1 btn-luxury btn-luxury-gold text-[10px] h-12 tracking-widest">
          REVIEW ORDER
        </button>
      </div>
    </div>
  );
};

// ── Confirm Step ─────────────────────────────────────────────────────────────
const ConfirmStep = ({ addressData, paymentData, items, subtotal, shipping, total, onPlace, onBack, processing }) => (
  <div>
    <div className="bg-midnight border border-champagne/10 p-6 space-y-6">
      <p className="font-cormorant text-ivory text-xl">Review Your Order</p>

      {/* Delivery address summary */}
      <div>
        <p className="font-jost text-[9px] tracking-[0.18em] uppercase text-champagne/70 mb-2">Delivering to</p>
        <p className="font-jost text-ivory text-xs">{addressData.firstName} {addressData.lastName}</p>
        <p className="font-jost text-stone text-xs mt-0.5 leading-relaxed">
          {addressData.address}, {addressData.city}, {addressData.state} – {addressData.pincode}
        </p>
        <p className="font-jost text-stone text-xs">{addressData.phone}</p>
      </div>

      {/* Payment summary */}
      <div>
        <p className="font-jost text-[9px] tracking-[0.18em] uppercase text-champagne/70 mb-2">Payment</p>
        <p className="font-jost text-ivory text-xs capitalize">
          {paymentData.method === 'upi' ? 'Razorpay — UPI / QR' :
           paymentData.method === 'card' ? 'Razorpay — Credit / Debit Card' :
           paymentData.method === 'netbanking' ? 'Razorpay — Net Banking' :
           'Cash on Delivery'}
        </p>
      </div>

      {/* Items */}
      <div>
        <p className="font-jost text-[9px] tracking-[0.18em] uppercase text-champagne/70 mb-3">Items ({items.reduce((a, b) => a + b.quantity, 0)})</p>
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.key} className="flex items-center gap-3">
              <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-14 object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-jost text-ivory text-xs truncate">{item.product.name}</p>
                {item.shade && <p className="font-jost text-stone text-[10px]">{item.shade.name}</p>}
                <p className="font-jost text-stone text-[10px]">Qty: {item.quantity}</p>
              </div>
              <p className="font-cormorant text-champagne text-sm shrink-0">{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Totals */}
      <div className="border-t border-champagne/10 pt-4 space-y-2">
        <div className="flex justify-between font-jost text-xs text-stone">
          <span>Subtotal</span><span className="text-ivory">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between font-jost text-xs text-stone">
          <span>Shipping</span>
          <span className={shipping === 0 ? 'text-green-400' : 'text-ivory'}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
        {paymentData.method === 'cod' && (
          <div className="flex justify-between font-jost text-xs text-stone">
            <span>COD charge</span><span className="text-ivory">{formatPrice(49)}</span>
          </div>
        )}
        <div className="flex justify-between font-cormorant text-lg pt-2 border-t border-champagne/10">
          <span className="text-ivory">Total</span>
          <span className="text-champagne font-semibold">{formatPrice(total + (paymentData.method === 'cod' ? 49 : 0))}</span>
        </div>
      </div>
    </div>

    <div className="flex gap-3 mt-6">
      <button type="button" onClick={onBack} className="w-1/3 btn-luxury border border-champagne/20 text-champagne text-[10px] h-12 hover:border-champagne/50 transition-colors">
        BACK
      </button>
      <button onClick={onPlace} disabled={processing} className="flex-1 btn-luxury btn-luxury-gold text-[10px] h-12 tracking-widest disabled:opacity-60">
        {processing ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
            PLACING ORDER...
          </span>
        ) : 'PLACE ORDER'}
      </button>
    </div>
  </div>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
const CheckoutPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [addressData, setAddressData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [orderSummaryOpen, setOrderSummaryOpen] = useState(false);
  const { items, getSubtotal, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-obsidian pt-24 flex flex-col items-center justify-center gap-5">
        <p className="font-cormorant text-ivory text-3xl">Sign in to checkout</p>
        <p className="font-jost text-stone text-sm">You need an account to place an order.</p>
        <button onClick={() => navigate('/')} className="btn-luxury btn-luxury-gold text-[10px]">GO HOME</button>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="min-h-screen bg-obsidian pt-24 flex flex-col items-center justify-center gap-4">
        <p className="font-cormorant text-ivory text-3xl">Your bag is empty</p>
        <Link to="/shop" className="btn-luxury btn-luxury-gold text-[10px]">SHOP NOW</Link>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const allFreeShipping = items.length > 0 && items.every(i => i.product.freeShipping);
  const shipping = allFreeShipping || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 149;
  const total = subtotal + shipping;

  const handleAddressNext = (data) => {
    setAddressData(data);
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentNext = (data) => {
    setPaymentData(data);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const placeOrderAPI = async (method, paymentId) => {
    const codExtra = method === 'cod' ? 49 : 0;
    const res = await api.post('/orders', {
      items: items.map(item => ({
        productId: item.product.id || item.product._id,
        slug: item.product.slug,
        name: item.product.name,
        image: item.product.images?.[0] || '',
        price: item.price,
        quantity: item.quantity,
        shade: item.shade?.name || null,
        size: item.size?.label || null,
      })),
      shippingAddress: {
        name: `${addressData.firstName} ${addressData.lastName}`,
        email: addressData.email,
        phone: addressData.phone,
        address: addressData.address,
        city: addressData.city,
        state: addressData.state,
        pincode: addressData.pincode,
      },
      paymentMethod: method,
      paymentId,
      deliveryMethod: 'standard',
      codCharge: codExtra,
      freeShipping: allFreeShipping,
    });
    clearCart();
    useAuthStore.getState().refreshProfile(); // pick up newly earned Siri Points
    const orderId = res.data.data?._id || res.data.data?.id || `ORD-${Date.now()}`;
    toast.success('Order placed successfully! ✦', TOAST);
    navigate(`/order-confirmation/${orderId}`);
  };

  const handlePlaceOrder = async () => {
    setProcessing(true);
    const codExtra = paymentData.method === 'cod' ? 49 : 0;
    const totalAmount = subtotal + shipping + codExtra;

    // COD: skip Razorpay, place order directly
    if (paymentData.method === 'cod') {
      try {
        await placeOrderAPI('cod', `cod_${Date.now()}`);
      } catch (err) {
        setProcessing(false);
        toast.error(err.response?.data?.message || 'Failed to place order. Please try again.');
      }
      return;
    }

    // Online payment: create Razorpay order → open modal → verify → place order
    try {
      const { data: { data: rpOrder } } = await api.post('/payment/create-order', {
        amount: totalAmount,
        currency: 'INR',
        receipt: `rcpt_${Date.now()}`,
      });

      await new Promise((resolve, reject) => {
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID || rpOrder.keyId,
          amount: rpOrder.amount,
          currency: rpOrder.currency,
          name: 'SiriSkin',
          description: 'Luxury Skincare Order',
          order_id: rpOrder.orderId,
          prefill: {
            name: `${addressData.firstName} ${addressData.lastName}`,
            email: addressData.email,
            contact: addressData.phone,
          },
          theme: { color: '#C9A96E' },
          handler: async (response) => {
            try {
              await api.post('/payment/verify', {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });
              await placeOrderAPI(paymentData.method, response.razorpay_payment_id);
              resolve();
            } catch (e) { reject(e); }
          },
          modal: { ondismiss: () => reject(new Error('cancelled')) },
        };
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (r) => reject(new Error(r.error?.description || 'Payment failed')));
        rzp.open();
      });
    } catch (err) {
      setProcessing(false);
      if (err.message === 'cancelled') {
        toast('Payment cancelled', TOAST);
      } else {
        toast.error(err.response?.data?.message || err.message || 'Payment failed. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-obsidian pt-20 md:pt-24">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-10">
        {/* Logo */}
        <Link to="/" className="block text-center mb-8">
          <span className="font-cormorant text-champagne text-2xl tracking-[0.2em]">SIRISKIN</span>
        </Link>

        <StepIndicator step={step} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="address" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                  <AddressStep user={user} onNext={handleAddressNext} />
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="payment" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                  <PaymentStep onNext={handlePaymentNext} onBack={() => setStep(0)} />
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="confirm" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                  <ConfirmStep
                    addressData={addressData}
                    paymentData={paymentData}
                    items={items}
                    subtotal={subtotal}
                    shipping={shipping}
                    total={total}
                    onPlace={handlePlaceOrder}
                    onBack={() => setStep(1)}
                    processing={processing}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-midnight border border-champagne/10 p-5 lg:sticky lg:top-28">
              <button
                className="flex items-center justify-between w-full mb-4 lg:cursor-default"
                onClick={() => setOrderSummaryOpen(o => !o)}
              >
                <p className="font-cormorant text-ivory text-lg">
                  Order Summary <span className="text-champagne">({items.reduce((a, b) => a + b.quantity, 0)})</span>
                </p>
                <span className="lg:hidden">
                  {orderSummaryOpen ? <ChevronUp size={14} className="text-stone" /> : <ChevronDown size={14} className="text-stone" />}
                </span>
              </button>

              <div className={`space-y-3 mb-4 ${orderSummaryOpen ? 'block' : 'hidden lg:block'}`}>
                {items.map(item => (
                  <div key={item.key} className="flex gap-3">
                    <div className="relative w-14 h-16 shrink-0">
                      <img src={item.product.images?.[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-champagne text-obsidian text-[9px] flex items-center justify-center font-jost">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-jost text-ivory text-xs truncate">{item.product.name}</p>
                      {item.shade && <p className="font-jost text-stone text-[10px]">{item.shade.name}</p>}
                      {item.size && <p className="font-jost text-stone text-[10px]">{item.size.label}</p>}
                    </div>
                    <p className="font-cormorant text-champagne text-sm shrink-0">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-champagne/10 pt-4 space-y-2">
                <div className="flex justify-between font-jost text-xs text-stone">
                  <span>Subtotal</span><span className="text-ivory">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between font-jost text-xs text-stone">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-400' : 'text-ivory'}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                {paymentData?.method === 'cod' && (
                  <div className="flex justify-between font-jost text-xs text-stone">
                    <span>COD charge</span><span className="text-ivory">{formatPrice(49)}</span>
                  </div>
                )}
                <div className="flex justify-between font-cormorant text-ivory text-lg pt-2 border-t border-champagne/10">
                  <span>Total</span>
                  <span className="text-champagne font-semibold">{formatPrice(total + (paymentData?.method === 'cod' ? 49 : 0))}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
