const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  firebaseUid: { type: String, index: true, sparse: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: false },
  authProvider: { type: String, enum: ['email', 'google', 'local'], default: 'email' },
  photoUrl: { type: String, default: '' },
  fcmToken: { type: String, default: '' },
  role: { type: String, enum: ['patient', 'doctor', 'pharmacist', 'admin'], default: 'patient' },
  phone: { type: String, default: '' },
  lastLoginAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', UserSchema);
