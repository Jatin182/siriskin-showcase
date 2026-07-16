const mockOrders = [
  {
    id: "ORD-2024-001",
    userId: "USER-001",
    orderNumber: "SS240001",
    items: [
      { productId: "SKU-001", name: "Golden Glow Vitamin C Serum", price: 2499, quantity: 1, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=80", shade: null, size: "30ml" },
      { productId: "SKU-007", name: "SPF 50 PA++++ Invisible Sunscreen Fluid", price: 1499, quantity: 1, image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=200&q=80", shade: null, size: "50ml" }
    ],
    subtotal: 3998,
    discount: 0,
    shipping: 0,
    gst: 720,
    total: 4718,
    promoCode: null,
    shippingAddress: { name: "Priya Sharma", line1: "42, Lotus Garden Apartments", line2: "Bandra West", city: "Mumbai", state: "Maharashtra", pincode: "400050", country: "India" },
    paymentMethod: "razorpay",
    paymentId: "pay_mock_001",
    status: "Delivered",
    createdAt: "2024-03-10T14:30:00Z",
    estimatedDelivery: "2024-03-15T00:00:00Z",
    deliveredAt: "2024-03-14T11:20:00Z",
    trackingNumber: "SS24001234IN"
  },
  {
    id: "ORD-2024-002",
    userId: "USER-001",
    orderNumber: "SS240002",
    items: [
      { productId: "SKU-021", name: "Velvet Matte Lip Kit", price: 1999, quantity: 2, image: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=200&q=80", shade: "Red Veil", size: null },
      { productId: "SKU-019", name: "Obsidian Precision Kajal", price: 699, quantity: 1, image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=200&q=80", shade: "Obsidian Black", size: null }
    ],
    subtotal: 4697,
    discount: 500,
    shipping: 0,
    gst: 756,
    total: 4953,
    promoCode: "SIRI10",
    shippingAddress: { name: "Priya Sharma", line1: "42, Lotus Garden Apartments", line2: "Bandra West", city: "Mumbai", state: "Maharashtra", pincode: "400050", country: "India" },
    paymentMethod: "razorpay",
    paymentId: "pay_mock_002",
    status: "Shipped",
    createdAt: "2024-04-02T10:15:00Z",
    estimatedDelivery: "2024-04-07T00:00:00Z",
    deliveredAt: null,
    trackingNumber: "SS24002345IN"
  },
  {
    id: "ORD-2024-003",
    userId: "USER-001",
    orderNumber: "SS240003",
    items: [
      { productId: "SKU-041", name: "The Starter Skin Ritual Kit", price: 3999, quantity: 1, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=80", shade: null, size: null }
    ],
    subtotal: 3999,
    discount: 0,
    shipping: 0,
    gst: 720,
    total: 4719,
    promoCode: null,
    shippingAddress: { name: "Priya Sharma", line1: "42, Lotus Garden Apartments", line2: "Bandra West", city: "Mumbai", state: "Maharashtra", pincode: "400050", country: "India" },
    paymentMethod: "simulate",
    paymentId: "sim_mock_003",
    status: "Processing",
    createdAt: "2024-04-18T16:45:00Z",
    estimatedDelivery: "2024-04-23T00:00:00Z",
    deliveredAt: null,
    trackingNumber: null
  },
  {
    id: "ORD-2024-004",
    userId: "USER-001",
    orderNumber: "SS240004",
    items: [
      { productId: "SKU-005", name: "Barrier Repair Rich Moisturizer", price: 2199, quantity: 1, image: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=200&q=80", shade: null, size: "50ml" },
      { productId: "SKU-004", name: "Peptide Complex Eye Cream", price: 2299, quantity: 1, image: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=200&q=80", shade: null, size: "15ml" }
    ],
    subtotal: 4498,
    discount: 0,
    shipping: 99,
    gst: 829,
    total: 5426,
    promoCode: null,
    shippingAddress: { name: "Priya Sharma", line1: "42, Lotus Garden Apartments", line2: "Bandra West", city: "Mumbai", state: "Maharashtra", pincode: "400050", country: "India" },
    paymentMethod: "razorpay",
    paymentId: "pay_mock_004",
    status: "Cancelled",
    createdAt: "2024-02-28T09:00:00Z",
    estimatedDelivery: "2024-03-05T00:00:00Z",
    deliveredAt: null,
    trackingNumber: null
  },
  {
    id: "ORD-2024-005",
    userId: "USER-002",
    orderNumber: "SS240005",
    items: [
      { productId: "SKU-042", name: "The Bridal Glow Set", price: 8999, quantity: 1, image: "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=200&q=80", shade: null, size: null }
    ],
    subtotal: 8999,
    discount: 0,
    shipping: 0,
    gst: 1620,
    total: 10619,
    promoCode: null,
    shippingAddress: { name: "Ananya Reddy", line1: "15, Jubilee Hills", line2: "", city: "Hyderabad", state: "Telangana", pincode: "500033", country: "India" },
    paymentMethod: "razorpay",
    paymentId: "pay_mock_005",
    status: "Delivered",
    createdAt: "2024-01-20T11:30:00Z",
    estimatedDelivery: "2024-01-25T00:00:00Z",
    deliveredAt: "2024-01-24T15:40:00Z",
    trackingNumber: "SS24005678IN"
  },
  {
    id: "ORD-2024-006",
    userId: "USER-002",
    orderNumber: "SS240006",
    items: [
      { productId: "SKU-035", name: "Saffron Veil Eau de Parfum 50ml", price: 5999, quantity: 1, image: "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=200&q=80", shade: null, size: "50ml" },
      { productId: "SKU-031", name: "Saffron Radiance Body Serum", price: 2299, quantity: 1, image: "https://images.unsplash.com/photo-1541188495357-ad2dc89487f4?w=200&q=80", shade: null, size: "150ml" }
    ],
    subtotal: 8298,
    discount: 800,
    shipping: 0,
    gst: 1350,
    total: 8848,
    promoCode: "ELITE20",
    shippingAddress: { name: "Ananya Reddy", line1: "15, Jubilee Hills", line2: "", city: "Hyderabad", state: "Telangana", pincode: "500033", country: "India" },
    paymentMethod: "razorpay",
    paymentId: "pay_mock_006",
    status: "Delivered",
    createdAt: "2024-03-05T13:20:00Z",
    estimatedDelivery: "2024-03-10T00:00:00Z",
    deliveredAt: "2024-03-09T10:15:00Z",
    trackingNumber: "SS24006789IN"
  },
  {
    id: "ORD-2024-007",
    userId: "USER-002",
    orderNumber: "SS240007",
    items: [
      { productId: "SKU-002", name: "Retinol Renewal Night Serum", price: 2999, quantity: 1, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&q=80", shade: null, size: "30ml" },
      { productId: "SKU-013", name: "Hyaluronic Acid Plumping Serum", price: 1699, quantity: 1, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&q=80", shade: null, size: "30ml" },
      { productId: "SKU-005", name: "Barrier Repair Rich Moisturizer", price: 2199, quantity: 1, image: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=200&q=80", shade: null, size: "50ml" }
    ],
    subtotal: 6897,
    discount: 0,
    shipping: 0,
    gst: 1241,
    total: 8138,
    promoCode: null,
    shippingAddress: { name: "Ananya Reddy", line1: "15, Jubilee Hills", line2: "", city: "Hyderabad", state: "Telangana", pincode: "500033", country: "India" },
    paymentMethod: "razorpay",
    paymentId: "pay_mock_007",
    status: "Shipped",
    createdAt: "2024-04-15T08:45:00Z",
    estimatedDelivery: "2024-04-20T00:00:00Z",
    deliveredAt: null,
    trackingNumber: "SS24007890IN"
  },
  {
    id: "ORD-2024-008",
    userId: "USER-001",
    orderNumber: "SS240008",
    items: [
      { productId: "SKU-016", name: "Luminous Skin Tint Foundation", price: 2799, quantity: 1, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200&q=80", shade: "Honey", size: null },
      { productId: "SKU-018", name: "Glow Blush Stick", price: 1499, quantity: 1, image: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=200&q=80", shade: "Rose Gold", size: null },
      { productId: "SKU-026", name: "Dewy Lock Setting Spray", price: 1199, quantity: 1, image: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=200&q=80", shade: null, size: "100ml" }
    ],
    subtotal: 5497,
    discount: 0,
    shipping: 0,
    gst: 989,
    total: 6486,
    promoCode: null,
    shippingAddress: { name: "Priya Sharma", line1: "42, Lotus Garden Apartments", line2: "Bandra West", city: "Mumbai", state: "Maharashtra", pincode: "400050", country: "India" },
    paymentMethod: "simulate",
    paymentId: "sim_mock_008",
    status: "Delivered",
    createdAt: "2024-04-01T12:00:00Z",
    estimatedDelivery: "2024-04-06T00:00:00Z",
    deliveredAt: "2024-04-05T16:30:00Z",
    trackingNumber: "SS24008901IN"
  }
];

module.exports = { mockOrders };
