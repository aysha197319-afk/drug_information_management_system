const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { isFirebaseReady } = require('./config/firebaseAdmin');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.json({
    status: 'ONLINE',
    message: 'MediLink Drug Information Management System - Firebase & MongoDB REST API',
    firebaseAdminReady: isFirebaseReady(),
    database: 'Cloud Firestore + MongoDB',
    version: '2.0.0',
    endpoints: [
      '/api/auth/verify-token',
      '/api/auth/firebase-sync',
      '/api/auth/me',
      '/api/auth/register',
      '/api/auth/login',
      '/api/auth/password-reset',
      '/api/firestore/status',
      '/api/firestore/profile',
      '/api/firestore/reminders',
      '/api/notifications/register-token',
      '/api/notifications/send',
      '/api/profile',
      '/api/medicines',
      '/api/reminders',
      '/api/pharmacies'
    ]
  });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/firestore', require('./routes/firestoreRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));
app.use('/api/medicines', require('./routes/medicineRoutes'));
app.use('/api/reminders', require('./routes/reminderRoutes'));
app.use('/api/pharmacies', require('./routes/pharmacyRoutes'));

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(`🚀 MediLink Backend Server running on port: ${PORT}`);
  console.log(`📡 Local URL:   http://localhost:${PORT}`);
  console.log(`🔥 Firebase:    ${isFirebaseReady() ? 'CONNECTED (Auth + Firestore + FCM)' : 'WAITING FOR serviceAccountKey.json'}`);
  console.log(`====================================================`);
});
