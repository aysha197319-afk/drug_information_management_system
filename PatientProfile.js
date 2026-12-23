const mongoose = require('mongoose');

const PatientProfileSchema = new mongoose.Schema({
  name: { type: String, required: true, default: 'Ayesha Rahman' },
  ageGender: { type: String, default: '32 years · Female · Dhaka' },
  bloodGroup: { type: String, default: 'O+' },
  patientId: { type: String, default: 'ML-2048' },
  email: { type: String, default: 'ayesha@example.com' },
  phone: { type: String, default: '+880 1712-345678' },
  emergencyContact: { type: String, default: '+880 1819-876543 (Brother)' },
  allergies: { type: [String], default: ['Penicillin', 'Sulfa Drugs', 'Dust/Pollen'] },
  chronicConditions: { type: [String], default: ['Hypertension (Stage 1)', 'Mild Asthma'] },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('PatientProfile', PatientProfileSchema);
