const mongoose = require('mongoose');

const ReminderSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  dosage: { type: String, required: true },
  time: { type: String, required: true },
  days: { type: String, default: 'Everyday' },
  status: { type: String, enum: ['Active', 'Completed', 'Paused'], default: 'Active' },
  note: { type: String, default: 'Take with full glass of water' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Reminder', ReminderSchema);
