const bcrypt = require('bcryptjs');

const mockUsers = [
  {
    id: "USER-001",
    name: "Priya Sharma",
    email: "priya@example.com",
    password: bcrypt.hashSync("password123", 10),
    phone: "9876543210",
    role: "user",
    skinType: "combination",
    skinConcerns: ["brightening", "anti-aging"],
    wishlist: ["SKU-001", "SKU-007", "SKU-021"],
    addresses: [
      {
        id: "ADDR-001",
        name: "Priya Sharma",
        line1: "42, Lotus Garden Apartments",
        line2: "Bandra West",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400050",
        country: "India",
        isDefault: true
      }
    ],
    rewardPoints: 1240,
    rewardTier: "Gold Veil",
    createdAt: "2024-01-15T10:00:00Z",
    refreshTokens: []
  },
  {
    id: "USER-002",
    name: "Ananya Reddy",
    email: "ananya@example.com",
    password: bcrypt.hashSync("password123", 10),
    phone: "9123456789",
    role: "user",
    skinType: "dry",
    skinConcerns: ["hydration", "anti-aging"],
    wishlist: ["SKU-004", "SKU-005", "SKU-012"],
    addresses: [
      {
        id: "ADDR-002",
        name: "Ananya Reddy",
        line1: "15, Jubilee Hills",
        line2: "",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500033",
        country: "India",
        isDefault: true
      }
    ],
    rewardPoints: 5800,
    rewardTier: "Obsidian Elite",
    createdAt: "2023-11-20T08:30:00Z",
    refreshTokens: []
  },
  {
    id: "USER-003",
    name: "Kavya Nair",
    email: "kavya@example.com",
    password: bcrypt.hashSync("password123", 10),
    phone: "9988776655",
    role: "user",
    skinType: "oily",
    skinConcerns: ["acne", "brightening"],
    wishlist: ["SKU-003", "SKU-011", "SKU-019"],
    addresses: [],
    rewardPoints: 320,
    rewardTier: "Radiance",
    createdAt: "2024-03-10T14:00:00Z",
    refreshTokens: []
  },
  {
    id: "ADMIN-001",
    name: "SiriSkin Admin",
    email: "admin@siriskin.com",
    password: bcrypt.hashSync("admin123", 10),
    phone: "9000000000",
    role: "admin",
    skinType: null,
    skinConcerns: [],
    wishlist: [],
    addresses: [],
    rewardPoints: 0,
    rewardTier: "Radiance",
    createdAt: "2023-01-01T00:00:00Z",
    refreshTokens: []
  }
];

module.exports = { mockUsers };
