const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  genericName: { type: String, required: true, trim: true },
  strength: { type: String, required: true },
  form: { type: String, default: 'Tablet' },
  manufacturer: { type: String, default: 'Square Pharmaceuticals Ltd.' },
  price: { type: String, default: '৳ 35.00' },
  category: { type: String, default: 'General' },
  isPopular: { type: Boolean, default: false },
  isPrescribedToPatient: { type: Boolean, default: false },
  dosage: { type: String, default: '1 tablet twice daily after meals' },
  scheduleTime: { type: String, default: '08:00 AM · 08:00 PM' },
  duration: { type: String, default: '14 days' },
  indications: { type: [String], default: [] },
  sideEffects: { type: [String], default: [] },
  warnings: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Medicine', MedicineSchema);
