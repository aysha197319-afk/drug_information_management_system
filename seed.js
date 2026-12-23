const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const PatientProfile = require('./models/PatientProfile');
const Medicine = require('./models/Medicine');
const Reminder = require('./models/Reminder');
const Pharmacy = require('./models/Pharmacy');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medilink_db';
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB. Seeding initial data...');

    await User.deleteMany({});
    await PatientProfile.deleteMany({});
    await Medicine.deleteMany({});
    await Reminder.deleteMany({});
    await Pharmacy.deleteMany({});

    await User.create([
      {
        name: 'Ayesha Rahman',
        email: 'ayesha@example.com',
        password: 'password123',
        role: 'patient',
        phone: '+880 1712-345678',
      },
      {
        name: 'Dr. Tanvir Ahmed',
        email: 'doctor@medilink.com',
        password: 'doctor123',
        role: 'doctor',
        phone: '+880 1819-001122',
      },
    ]);

    await PatientProfile.create({
      name: 'Ayesha Rahman',
      ageGender: '32 years · Female · Dhaka',
      bloodGroup: 'O+',
      patientId: 'ML-2048',
      email: 'ayesha@example.com',
      phone: '+880 1712-345678',
      emergencyContact: '+880 1819-876543 (Brother)',
      allergies: ['Penicillin', 'Sulfa Drugs', 'Dust/Pollen'],
      chronicConditions: ['Hypertension (Stage 1)', 'Mild Asthma'],
    });

    await Medicine.create([
      {
        name: 'Napa Extra',
        genericName: 'Paracetamol + Caffeine',
        strength: '500mg + 65mg',
        form: 'Tablet',
        manufacturer: 'Beximco Pharmaceuticals Ltd.',
        price: '৳ 35.00',
        category: 'Analgesic',
        isPopular: true,
        isPrescribedToPatient: false,
        indications: ['Fever', 'Headache', 'Mild to Moderate Pain'],
        sideEffects: ['Nausea', 'Restlessness if taken at night'],
      },
      {
        name: 'Seclo 20',
        genericName: 'Omeprazole',
        strength: '20mg',
        form: 'Capsule',
        manufacturer: 'Square Pharmaceuticals Ltd.',
        price: '৳ 60.00',
        category: 'Anti-ulcerant',
        isPopular: true,
        isPrescribedToPatient: true,
        dosage: '1 capsule once daily before breakfast',
        scheduleTime: '07:30 AM',
        duration: '30 days',
        indications: ['GERD', 'Gastric Ulcer', 'Hyperacidity'],
        sideEffects: ['Headache', 'Abdominal pain'],
      },
      {
        name: 'Amodis 400',
        genericName: 'Metronidazole',
        strength: '400mg',
        form: 'Tablet',
        manufacturer: 'Square Pharmaceuticals Ltd.',
        price: '৳ 22.00',
        category: 'Antibacterial',
        isPopular: true,
        isPrescribedToPatient: false,
        indications: ['Amoebiasis', 'Bacterial infections'],
        sideEffects: ['Metallic taste', 'Dry mouth'],
      },
      {
        name: 'Monas 10',
        genericName: 'Montelukast Sodium',
        strength: '10mg',
        form: 'Tablet',
        manufacturer: 'Acme Laboratories Ltd.',
        price: '৳ 160.00',
        category: 'Respiratory',
        isPopular: true,
        isPrescribedToPatient: true,
        dosage: '1 tablet once at night',
        scheduleTime: '10:00 PM',
        duration: '60 days',
        indications: ['Asthma prevention', 'Allergic rhinitis'],
        sideEffects: ['Drowsiness', 'Vivid dreams'],
      },
      {
        name: 'Ciprocin 500',
        genericName: 'Ciprofloxacin',
        strength: '500mg',
        form: 'Tablet',
        manufacturer: 'Square Pharmaceuticals Ltd.',
        price: '৳ 120.00',
        category: 'Antibiotic',
        isPopular: false,
        isPrescribedToPatient: true,
        dosage: '1 tablet every 12 hours after food',
        scheduleTime: '08:00 AM · 08:00 PM',
        duration: '7 days',
        indications: ['Respiratory tract infection', 'Urinary tract infection'],
        sideEffects: ['Nausea', 'Dizziness'],
      },
    ]);

    await Reminder.create([
      {
        medicineName: 'Seclo 20mg',
        dosage: '1 capsule before breakfast',
        time: '07:30 AM',
        days: 'Everyday',
        status: 'Active',
        note: 'Take 30 minutes before meal',
      },
      {
        medicineName: 'Ciprocin 500mg',
        dosage: '1 tablet after breakfast',
        time: '08:00 AM',
        days: 'Everyday',
        status: 'Active',
        note: 'Take with plenty of water',
      },
      {
        medicineName: 'Monas 10mg',
        dosage: '1 tablet at bedtime',
        time: '10:00 PM',
        days: 'Everyday',
        status: 'Active',
        note: 'Take right before sleeping',
      },
    ]);

    await Pharmacy.create([
      {
        name: 'Lazz Pharma (24/7)',
        address: 'Kalabagan, Mirpur Road, Dhaka',
        phone: '+880 1711-223344',
        distance: '0.8 km',
        rating: 4.8,
        isOpen: true,
        hours: '24 Hours Open',
      },
      {
        name: 'Arogga Health Center',
        address: 'Dhanmondi 27, Dhaka',
        phone: '+880 1812-998877',
        distance: '1.4 km',
        rating: 4.6,
        isOpen: true,
        hours: '08:00 AM - 11:30 PM',
      },
    ]);

    console.log('✅ MediLink MongoDB Database Seeded Successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seedData();
