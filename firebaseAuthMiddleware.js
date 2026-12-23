const { getAuth, isFirebaseReady } = require('../config/firebaseAdmin');

/**
 * Middleware: Strictly verify Firebase ID Token from `Authorization: Bearer <token>`
 */
const verifyFirebaseToken = async (req, res, next) => {
  if (!isFirebaseReady()) {
    return res.status(503).json({
      success: false,
      message:
        'Firebase Admin SDK is not configured on backend. Place serviceAccountKey.json in medilink_app/backend/ folder.',
    });
  }

  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Missing Bearer Firebase ID token',
    });
  }

  const idToken = authHeader.split('Bearer ')[1].trim();
  if (!idToken) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Empty Firebase ID token',
    });
  }

  try {
    const decodedToken = await getAuth().verifyIdToken(idToken);
    req.firebaseUser = decodedToken;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired Firebase ID token',
      error: error.message,
    });
  }
};

/**
 * Middleware: Attach verified Firebase user if Bearer token is present; otherwise continue.
 */
const optionalFirebaseToken = async (req, res, next) => {
  if (!isFirebaseReady()) return next();

  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return next();

  const idToken = authHeader.split('Bearer ')[1].trim();
  if (!idToken) return next();

  try {
    req.firebaseUser = await getAuth().verifyIdToken(idToken);
  } catch (_) {}
  next();
};

module.exports = {
  verifyFirebaseToken,
  optionalFirebaseToken,
};
