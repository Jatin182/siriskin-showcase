const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const AddressSchema = new mongoose.Schema({
  id:       String,
  name:     String,
  line1:    String,
  line2:    String,
  city:     String,
  state:    String,
  pincode:  String,
  phone:    String,
  isDefault:{ type: Boolean, default: false },
});

const UserSchema = new mongoose.Schema({
  id:           { type: String },
  name:         { type: String, required: true },
  email:        { type: String, required: true, unique: true, lowercase: true, index: true },
  password:     { type: String, required: true, select: false },
  phone:        { type: String },
  role:         { type: String, enum: ['user', 'admin'], default: 'user' },
  avatar:       { type: String },
  skinType:     { type: String },
  skinConcerns: [{ type: String }],
  wishlist:     [{ type: String }],
  points:       { type: Number, default: 0 },
  pointsHistory:[{
    orderId:  String,
    points:   Number,
    reason:   String,
    at:       { type: Date, default: Date.now },
  }],
  securityLog:  [{
    action:   String,   // e.g. 'password_changed', 'phone_changed'
    detail:   String,
    at:       { type: Date, default: Date.now },
  }],
  addresses:    [AddressSchema],
  isVerified:           { type: Boolean, default: false },
  googleId:             { type: String, index: true, sparse: true },
  refreshTokens:        [{ type: String }],
  _verifyOtp:           { type: String, select: false },
  _verifyOtpExpires:    { type: Number, select: false },
  _resetOtp:            { type: String, select: false },
  _resetOtpExpires:     { type: Number, select: false },
}, { timestamps: true });

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

UserSchema.methods.comparePassword = async function (plain) {
  return bcrypt.compare(plain, this.password);
};

UserSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.refreshTokens;
  return obj;
};

module.exports = mongoose.model('User', UserSchema);
