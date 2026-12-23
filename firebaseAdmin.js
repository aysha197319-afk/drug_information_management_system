const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

let firebaseInitialized = false;

/**
 * Initialize Firebase Admin SDK for:
 * 1. Verifying Firebase ID Tokens (Google Sign-In & Email/Password)
 * 2. Cloud Firestore Database
 * 3. Firebase Cloud Messaging (FCM Push Notifications)
 */
const initFirebaseAdmin = () => {
  if (firebaseInitialized || admin.apps.length > 0) {
    firebaseInitialized = true;
    return true;
  }

  try {
    const keyPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
      ? path.resolve(process.env.FIREBASE_SERVICE_ACCOUNT_PATH)
      : path.join(__dirname, '..', 'serviceAccountKey.json');

    if (fs.existsSync(keyPath)) {
      const serviceAccount = require(keyPath);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      firebaseInitialized = true;
      console.log('🔥 Firebase Admin SDK Connected (Auth, Firestore, FCM Ready)');
      return true;
    }

    if (
      process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY
    ) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        }),
      });
      firebaseInitialized = true;
      console.log('🔥 Firebase Admin SDK Connected via .env credentials');
      return true;
    }

    console.warn(
      '⚠️ Firebase Admin SDK waiting for serviceAccountKey.json in medilink_app/backend/ folder.'
    );
    return false;
  } catch (error) {
    console.error('❌ Firebase Admin Init Error:', error.message);
    return false;
  }
};

initFirebaseAdmin();

const isFirebaseReady = () => firebaseInitialized && admin.apps.length > 0;
const getAuth = () => (isFirebaseReady() ? admin.auth() : null);
const getFirestore = () => (isFirebaseReady() ? admin.firestore() : null);
const getMessaging = () => (isFirebaseReady() ? admin.messaging() : null);

module.exports = {
  admin,
  initFirebaseAdmin,
  isFirebaseReady,
  getAuth,
  getFirestore,
  getMessaging,
};
