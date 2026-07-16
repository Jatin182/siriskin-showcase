export const CATEGORIES = [
  { id: 'skincare', label: 'Skincare', path: '/shop/skincare' },
  { id: 'makeup', label: 'Makeup', path: '/shop/makeup' },
  { id: 'body', label: 'Body & Fragrance', path: '/shop/body' },
  { id: 'kits', label: 'Kits & Sets', path: '/shop/kits' },
];

export const SKIN_TYPES = ['all', 'dry', 'oily', 'combination', 'sensitive'];

export const CONCERNS = [
  { id: 'brightening', label: 'Brightening' },
  { id: 'anti-aging', label: 'Anti-Aging' },
  { id: 'hydration', label: 'Hydration' },
  { id: 'acne', label: 'Acne & Blemishes' },
  { id: 'pigmentation', label: 'Pigmentation' },
];

export const REWARD_TIERS = [
  { name: 'Radiance', min: 0, max: 4999, color: '#C9A96E', icon: '✦', earnRate: 1 },
  { name: 'Gold Veil', min: 5000, max: 19999, color: '#D4AF6E', icon: '♛', earnRate: 1 },
  { name: 'Obsidian Elite', min: 20000, max: Infinity, color: '#E8D5B0', icon: '◆', earnRate: 2 },
];

export const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa',
  'Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala',
  'Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland',
  'Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura',
  'Uttar Pradesh','Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh',
  'Puducherry','Chandigarh','Andaman & Nicobar Islands','Lakshadweep',
  'Dadra & Nagar Haveli and Daman & Diu',
];

export const FREE_SHIPPING_THRESHOLD = 999;

// Update this when a branded address (e.g. hello@siriskin.in) is ready
export const SUPPORT_EMAIL = 'jatinramesh182@gmail.com';

export const ANNOUNCEMENT_MESSAGES = [
  '✦ Free shipping on orders above ₹999',
  '✦ Earn Siri Points on every purchase — Join Rewards',
  '✦ Makeup & Body collections coming soon',
  '✦ Follow us on Instagram — @siriskin.in',
];
