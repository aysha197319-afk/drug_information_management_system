const mongoose = require('mongoose');

const PharmacySchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  phone: { type: String, default: '+880 1700-112233' },
  distance: { type: String, default: '0.8 km' },
  rating: { type: Number, default: 4.8 },
  isOpen: { type: Boolean, default: true },
  hours: { type: String, default: '24 Hours Open' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Pharmacy', PharmacySchema);
