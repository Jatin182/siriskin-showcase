const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  id:             { type: String, required: true, unique: true },
  slug:           { type: String, required: true, unique: true, index: true },
  name:           { type: String, required: true },
  brand:          { type: String, default: 'SiriSkin' },
  category:       { type: String, required: true, index: true },
  subcategory:    { type: String },
  price:          { type: Number, required: true },
  compareAtPrice: { type: Number },
  currency:       { type: String, default: 'INR' },
  rating:         { type: Number, default: 4.5 },
  reviewCount:    { type: Number, default: 0 },
  images:         [{ type: String }],
  badge:          { type: String },
  shortDescription: { type: String },
  longDescription:  { type: String },
  keyBenefits:    [{ type: String }],
  ingredients: {
    hero: [{ name: String, benefit: String }],
    full: String,
  },
  howToUse:    { type: String },
  shades:      [{ name: String, hex: String }],
  sizes:       [{ label: String, ml: Number, price: Number }],
  skinType:    [{ type: String }],
  concerns:    [{ type: String }],
  isNewArrival:{ type: Boolean, default: false },
  isBestseller:{ type: Boolean, default: false },
  isLimited:   { type: Boolean, default: false },
  stock:       { type: Number, default: 100 },
  tags:        [{ type: String }],
  displayOrder:{ type: Number, default: 999 },
}, { timestamps: true });

ProductSchema.index({ name: 'text', shortDescription: 'text', tags: 'text' });

module.exports = mongoose.model('Product', ProductSchema);
